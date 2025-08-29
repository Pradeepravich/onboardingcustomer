import { useState, useEffect } from "react";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { TextField, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

interface Customer {
  id: number;
  name: string;
  email: string;
  status: "Draft" | "Submitted" | "Approved";
}

const STORAGE_KEY = "customers";

export default function CustomerList() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Load customers from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setCustomers(JSON.parse(saved));
    } else {
      // initialize with some dummy customers if none in storage
      const initial: Customer[] = [
        { id: 1, name: "John Doe", email: "john@example.com", status: "Draft" },
        { id: 2, name: "Jane Smith", email: "jane@example.com", status: "Submitted" },
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      setCustomers(initial);
    }
  }, []);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "name", headerName: "Name", width: 180 },
    { field: "email", headerName: "Email", width: 220 },
    { field: "status", headerName: "Status", width: 150 },
    {
      field: "actions",
      headerName: "Actions",
      width: 250,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button onClick={() => navigate(`/customers/${params.row.id}`)}>View</Button>
          {params.row.status === "Draft" && (
            <Button onClick={() => navigate(`/onboarding/${params.row.id}`)}>Edit Draft</Button>
          )}
        </Stack>
      ),
    },
  ];

  return (
    <div style={{ height: 500, width: "100%" }}>
      <Stack direction="row" spacing={2} mb={2}>
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button variant="contained" onClick={() => navigate("/onboarding/new")}>
          New Onboarding
        </Button>
      </Stack>
      <DataGrid
        rows={filtered}
        columns={columns}
        pageSizeOptions={[5, 10]}
        pagination
        disableRowSelectionOnClick
      />
    </div>
  );
}
