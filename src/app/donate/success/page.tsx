"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

interface Donation {
  firstName: string;
  lastName: string;
  amount: number;
  campaignTitle: string;
  status: string;
}

export default function DonateSuccess() {
  const searchParams = useSearchParams();
  const paymentReference = searchParams.get("paymentReference");

  const [donation, setDonation] = useState<Donation | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!paymentReference) return;

    // Fetch donation details from your backend
    fetch(`/api/v1/user/campaigns/donate/status?reference=${paymentReference}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setDonation(data.donation);
      })
      .finally(() => setLoading(false));
  }, [paymentReference]);

  if (loading) return <p>Loading...</p>;

  if (!donation) return <p>Donation not found!</p>;

  return (
    <div className="p-8 text-center">
      <h1 className="text-3xl font-bold text-green-600">Thank You!</h1>
      <p className="mt-4 text-lg">
        {donation.firstName}, your donation of <strong>₦{donation.amount}</strong> to{" "}
        <strong>{donation.campaignTitle}</strong> was successful.
      </p>
      <p className="mt-2 text-gray-600">Reference: {paymentReference}</p>
    </div>
  );
}
