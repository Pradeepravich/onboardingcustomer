import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, Typography, Stack, Button } from "@mui/material";
import { useEffect, useState } from "react";

interface Customer {
  id: number;
  name: string;
  email: string;
  status: "Draft" | "Submitted" | "Approved";
}

const STORAGE_KEY = "customers";

export default function CustomerView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<Customer | null>(null);

  useEffect(() => {
    if (id) {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const customers: Customer[] = JSON.parse(saved);
        const found = customers.find((c) => c.id === Number(id));
        if (found) setCustomer(found);
      }
    }
  }, [id]);

  if (!customer) {
    return (
      <Typography variant="h6" color="error" textAlign="center">
        Customer not found.
      </Typography>
    );
  }

  return (
    <Card sx={{ maxWidth: 500, margin: "auto", mt: 4, p: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Customer Profile
        </Typography>

        <Stack spacing={1}>
          <Typography><b>ID:</b> {customer.id}</Typography>
          <Typography><b>Name:</b> {customer.name}</Typography>
          <Typography><b>Email:</b> {customer.email}</Typography>
          <Typography><b>Status:</b> {customer.status}</Typography>
        </Stack>

        <Stack direction="row" spacing={2} mt={3}>
          {customer.status === "Draft" && (
            <Button
              variant="outlined"
              onClick={() => navigate(`/onboarding/${customer.id}`)}
            >
              Edit Draft
            </Button>
          )}
          <Button variant="contained" onClick={() => navigate("/customers")}>
            Back to List
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
