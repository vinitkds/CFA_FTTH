import React, { useMemo, useState } from "react";

function validateFinancialYear(fy) {
  const match = /^(\d{4})-(\d{2})$/.exec((fy || "").trim());
  if (!match) {
    return "Enter a valid financial year like 2025-26.";
  }
  const startYear = Number(match[1]);
  const endSuffix = Number(match[2]);
  if (endSuffix !== (startYear + 1) % 100) {
    return "Invalid Financial Year (e.g., 2025-26).";
  }
  return "";
}

const OLTInfraChargesForm = ({
  oltOptions = [],
  previousBalance = 0,
  onSubmitRecord,
}) => {
  const [formData, setFormData] = useState({
    OLT: "",
    financial_Year: "",
    applicableInfraCharges: 0,
    applicableSecurityDeposit: 0,
    applicableOneTimeCharges: 0,
    infraChargesWaiver: 0,
    securityDepositWaiver: 0,
    oneTimeChargesWaiver: 0,
    REM_Invoice_No: "",
    amount_Collected: 0,
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setError("");
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "number" ? (value === "" ? 0 : Number(value)) : value,
    }));
  };

  const preview = useMemo(() => {
    const infraNet =
      (Number(formData.applicableInfraCharges) -
        Number(formData.infraChargesWaiver)) *
      1.18;
    const securityNet =
      Number(formData.applicableSecurityDeposit) -
      Number(formData.securityDepositWaiver);
    const oneTimeNet =
      (Number(formData.applicableOneTimeCharges) -
        Number(formData.oneTimeChargesWaiver)) *
      1.18;

    const totalChargesThisYear = Math.trunc(
      infraNet + securityNet + oneTimeNet
    );
    const amountBalance =
      Number(previousBalance) +
      totalChargesThisYear -
      Number(formData.amount_Collected);

    return { totalChargesThisYear, amountBalance };
  }, [formData, previousBalance]);

  const validateForm = () => {
    if (!formData.OLT) {
      return "Please select an OLT.";
    }

    const fyError = validateFinancialYear(formData.financial_Year);
    if (fyError) {
      return fyError;
    }

    if (
      formData.infraChargesWaiver < 0 ||
      formData.securityDepositWaiver < 0 ||
      formData.oneTimeChargesWaiver < 0
    ) {
      return "Waivers cannot be negative.";
    }

    if (formData.infraChargesWaiver > formData.applicableInfraCharges) {
      return "Waiver cannot exceed Infra Charges.";
    }

    if (formData.securityDepositWaiver > formData.applicableSecurityDeposit) {
      return "Waiver cannot exceed Security Deposit.";
    }

    if (formData.oneTimeChargesWaiver > formData.applicableOneTimeCharges) {
      return "Waiver cannot exceed One Time Charges.";
    }

    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationMsg = validateForm();
    if (validationMsg) {
      setError(validationMsg);
      return;
    }

    const payload = {
      OLT: formData.OLT,
      financial_Year: formData.financial_Year.trim(),
      applicableInfraCharges: Number(formData.applicableInfraCharges),
      applicableSecurityDeposit: Number(formData.applicableSecurityDeposit),
      applicableOneTimeCharges: Number(formData.applicableOneTimeCharges),
      infraChargesWaiver: Number(formData.infraChargesWaiver),
      securityDepositWaiver: Number(formData.securityDepositWaiver),
      oneTimeChargesWaiver: Number(formData.oneTimeChargesWaiver),
      REM_Invoice_No: formData.REM_Invoice_No.trim() || null,
      amount_Collected: Number(formData.amount_Collected),
    };

    console.log("Infra charges form submitted:", payload);
    if (onSubmitRecord) {
      onSubmitRecord(payload);
    }
  };

  return (
    <>
      <div>
        <h1>Add OLT Infra Charges</h1>

        {error && <div role="alert">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="OLT">OLT</label>
            <select
              id="OLT"
              name="OLT"
              value={formData.OLT}
              onChange={handleChange}
              required
            >
              <option value="">-- Select OLT --</option>
              {oltOptions.map((olt) => (
                <option key={olt.id} value={olt.id}>
                  {olt.label || `${olt.OLT_IP} - ${olt.OA_Name}`}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="financial_Year">Financial Year</label>
            <input
              id="financial_Year"
              type="text"
              name="financial_Year"
              placeholder="2025-26"
              value={formData.financial_Year}
              onChange={handleChange}
              maxLength={7}
              required
            />
          </div>

          <div>
            <label htmlFor="REM_Invoice_No">REM Invoice No</label>
            <input
              id="REM_Invoice_No"
              type="text"
              name="REM_Invoice_No"
              value={formData.REM_Invoice_No}
              onChange={handleChange}
              maxLength={30}
            />
          </div>

          <div>
            <label htmlFor="applicableInfraCharges">
              Applicable Infra Charges
            </label>
            <input
              id="applicableInfraCharges"
              type="number"
              name="applicableInfraCharges"
              value={formData.applicableInfraCharges}
              onChange={handleChange}
              min={0}
              step={1}
              required
            />
          </div>

          <div>
            <label htmlFor="infraChargesWaiver">Infra Charges Waiver</label>
            <input
              id="infraChargesWaiver"
              type="number"
              name="infraChargesWaiver"
              value={formData.infraChargesWaiver}
              onChange={handleChange}
              min={0}
              max={formData.applicableInfraCharges}
              step={1}
              required
            />
          </div>

          <div>
            <label htmlFor="applicableSecurityDeposit">
              Applicable Security Deposit
            </label>
            <input
              id="applicableSecurityDeposit"
              type="number"
              name="applicableSecurityDeposit"
              value={formData.applicableSecurityDeposit}
              onChange={handleChange}
              min={0}
              step={1}
              required
            />
          </div>

          <div>
            <label htmlFor="securityDepositWaiver">
              Security Deposit Waiver
            </label>
            <input
              id="securityDepositWaiver"
              type="number"
              name="securityDepositWaiver"
              value={formData.securityDepositWaiver}
              onChange={handleChange}
              min={0}
              max={formData.applicableSecurityDeposit}
              step={1}
              required
            />
          </div>

          <div>
            <label htmlFor="applicableOneTimeCharges">
              Applicable One-Time Charges
            </label>
            <input
              id="applicableOneTimeCharges"
              type="number"
              name="applicableOneTimeCharges"
              value={formData.applicableOneTimeCharges}
              onChange={handleChange}
              min={0}
              step={1}
              required
            />
          </div>

          <div>
            <label htmlFor="oneTimeChargesWaiver">
              One-Time Charges Waiver
            </label>
            <input
              id="oneTimeChargesWaiver"
              type="number"
              name="oneTimeChargesWaiver"
              value={formData.oneTimeChargesWaiver}
              onChange={handleChange}
              min={0}
              max={formData.applicableOneTimeCharges}
              step={1}
              required
            />
          </div>

          <div>
            <label htmlFor="amount_Collected">Amount Collected</label>
            <input
              id="amount_Collected"
              type="number"
              name="amount_Collected"
              value={formData.amount_Collected}
              onChange={handleChange}
              min={0}
              step={1}
              required
            />
          </div>

          <div>
            <p>Previous Dues: {previousBalance}</p>
            <p>
              Total Applicable Charges This Year:{" "}
              {preview.totalChargesThisYear}
            </p>
            <p>Estimated Closing Balance: {preview.amountBalance}</p>
          </div>

          <button type="submit">Save</button>
        </form>
      </div>
    </>
  );
};

export default OLTInfraChargesForm;