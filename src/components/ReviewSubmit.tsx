import React from "react";
import { Typography, Box } from "@mui/material";
import type { OnboardingData } from "../utils/types";

interface Props {
  data: OnboardingData;
}

const ReviewSubmit: React.FC<Props> = ({ data }) => (
  <Box>
    <Typography variant="h6">Review your details</Typography>
    <h4>FirstName: {data.profile.firstName}</h4>
    <h4>LastName: {data.profile.lastName}</h4>
    <h4>Age: {data.profile.age}</h4>
    <h4>Email: {data.account.email}</h4>
  </Box>
);

export default ReviewSubmit;
