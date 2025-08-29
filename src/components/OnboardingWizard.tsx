import { useEffect, useState } from "react";
import { Button, TextField, Stack, Stepper, Step, StepLabel } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";

interface Customer {
  id: number;
  name: string;
  email: string;
  accountNumber: string;
  address: string;
  status: "Draft" | "Submitted" | "Approved";
}

const STORAGE_KEY = "customers";

const steps = ["Account Details", "Customer Profile", "Review & Submit"];

export default function OnboardingWizard() {
  const { id } = useParams();
  const navigate = useNavigate();

  // wizard step state
  const [activeStep, setActiveStep] = useState(0);

  // form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [address, setAddress] = useState("");

  // Load existing draft if editing
  useEffect(() => {
    if (id && id !== "new") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const customers: Customer[] = JSON.parse(saved);
        const existing = customers.find((c) => c.id === Number(id));
        if (existing) {
          setName(existing.name);
          setEmail(existing.email);
          setAccountNumber(existing.accountNumber || "");
          setAddress(existing.address || "");
        }
      }
    }
  }, [id]);

  const saveCustomer = (status: "Draft" | "Submitted") => {
    const saved = localStorage.getItem(STORAGE_KEY);
    let customers: Customer[] = saved ? JSON.parse(saved) : [];

    if (id && id !== "new") {
      // Update existing
      customers = customers.map((c) =>
        c.id === Number(id)
          ? { ...c, name, email, accountNumber, address, status }
          : c
      );
    } else {
      // Add new
      const newCustomer: Customer = {
        id: Date.now(),
        name,
        email,
        accountNumber,
        address,
        status,
      };
      customers.push(newCustomer);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
    navigate("/customers");
  };

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  return (
    <div style={{ maxWidth: 500, margin: "auto" }}>
      <h2>{id === "new" ? "New Onboarding" : "Edit Onboarding"}</h2>

      {/* Stepper */}
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <div style={{ marginTop: 30 }}>
        {activeStep === 0 && (
          <Stack spacing={2}>
            <TextField
              label="Account Number"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              fullWidth
            />
            <TextField
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
            />
          </Stack>
        )}

        {activeStep === 1 && (
          <Stack spacing={2}>
            <TextField
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />
            <TextField
              label="Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              fullWidth
              multiline
              rows={3}
            />
          </Stack>
        )}

        {activeStep === 2 && (
          <Stack spacing={2}>
            <h3>Review</h3>
            <p>
              <b>Account Number:</b> {accountNumber}
            </p>
            <p>
              <b>Email:</b> {email}
            </p>
            <p>
              <b>Name:</b> {name}
            </p>
            <p>
              <b>Address:</b> {address}
            </p>

            <Stack direction="row" spacing={2}>
              <Button variant="outlined" onClick={() => saveCustomer("Draft")}>
                Save as Draft
              </Button>
              <Button variant="contained" onClick={() => saveCustomer("Submitted")}>
                Submit
              </Button>
            </Stack>
          </Stack>
        )}
      </div>

      {/* Navigation buttons */}
      <Stack direction="row" spacing={2} style={{ marginTop: 30 }}>
        {activeStep > 0 && (
          <Button variant="outlined" onClick={handleBack}>
            Back
          </Button>
        )}
        {activeStep < steps.length - 1 && (
          <Button variant="contained" onClick={handleNext}>
            Next
          </Button>
        )}
      </Stack>
    </div>
  );
}
