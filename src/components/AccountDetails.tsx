import React from "react";
import { TextField, Box } from "@mui/material";

interface Props {
  data: { email: string; password: string };
  setData: (d: { email: string; password: string }) => void;
}

const AccountDetails: React.FC<Props> = ({ data, setData }) => (
  <Box display="flex" flexDirection="column" gap={2}>
    <TextField
      label="Email"
      value={data.email}
      onChange={(e) => setData({ ...data, email: e.target.value })}
      required
    />
    <TextField
      label="Password"
      type="password"
      value={data.password}
      onChange={(e) => setData({ ...data, password: e.target.value })}
      required
    />
  </Box>
);

export default AccountDetails;
