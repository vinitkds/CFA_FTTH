import * as Yup from "yup";

const ipv4Regex =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

export const OLTFormSchema = Yup.object({
  OLT_IP: Yup.string()
    .trim()
    .matches(ipv4Regex, "Enter a valid IPv4 address")
    .required("This field is required"),

  OA_Name: Yup.string()
    .trim()
    .matches(/^[A-Z]{3}$/, "OA Name must be 3 uppercase letters")
    .max(3, "OA Name must be 3 characters")
    .required("This field is required"),

  dateOfInstallation: Yup.date()
    .typeError("Enter a valid date")
    .test(
      "is-not-future",
      "Date of installation cannot be in the future",
      (value) => !value || value <= new Date()
    )
    .required("Date of installation is required"),

  franchisee_Name: Yup.string()
    .trim()
    .max(50, "Franchisee Name must be at most 50 characters")
    .required("Franchisee Name is required"),

  located_at: Yup.string()
    .oneOf(
      ["BSNL premises", "Own premises"],
      "Please select where the OLT is located"
    )
    .required("Location is required"),

  REM_ID: Yup.string()
    .trim()
    .max(30, "REM ID must be at most 30 characters")
    .required("REM ID is required"),
});