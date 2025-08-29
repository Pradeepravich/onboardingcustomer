import React from "react";
import { TextField, Box } from "@mui/material";

interface Props {
  data: { firstName: string; lastName: string; age: number | "" };
  setData: (d: { firstName: string; lastName: string; age: number | "" }) => void;
}

const CustomerProfile: React.FC<Props> = ({ data, setData }) => (
  <Box display="flex" flexDirection="column" gap={2}>
    <TextField
      label="First Name"
      value={data.firstName}
      onChange={(e) => setData({ ...data, firstName: e.target.value })}
      required
    />
    <TextField
      label="Last Name"
      value={data.lastName}
      onChange={(e) => setData({ ...data, lastName: e.target.value })}
      required
    />
    <TextField
      label="Age"
      type="number"
      value={data.age}
      onChange={(e) => setData({ ...data, age: Number(e.target.value) })}
    />
  </Box>
);

export default CustomerProfile;
