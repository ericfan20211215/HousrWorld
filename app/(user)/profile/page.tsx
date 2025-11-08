"use client";

import { useEffect, useState } from "react";
import { User } from "@/lib/definitions";

export default function ProfilePage() {
  const [user, setUser] = useState<User>();
  const [loading, setLoading] = useState(true);

  // Simulate fetching data (mocked, no backend)
  useEffect(() => {
    // mimic small delay like an API call
    setTimeout(() => {
      setUser({
        id: "WH-00124",
        firstName: "Demo",
        lastName: "User",
        email: "demo.user@worldhousr.com",
        phone: "+44 7000 123456",
        dob: "2000-01-01",
        address: "123 Demo Street",
        city: "Manchester",
        postcode: "M13 9PL",
        rentAmountMonthly: 1250,
        creditsBalance: 450,
        createdAt: "2024-05-15",
        updatedAt: "2025-11-08",
      });
      setLoading(false);
    }, 800);
  }, []);

  if (loading)
    return (
      <div className="profile-page">
        <p>Loading profile...</p>
      </div>
    );
  if (!user)
    return (
      <div className="profile-page">
        <p>No user data found.</p>
      </div>
    );

  return (
    <div className="profile-page pt-20">
      <h1>Profile Dashboard</h1>

      <div className="profile-header">
        <div className="profile-avatar">
          <img
            src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${user.firstName}`}
            alt="User Avatar"
          />
        </div>
        <div className="profile-identity">
          <h2>
            {user.firstName} {user.lastName}
          </h2>
          <p>
            <strong>User ID:</strong> {user.id}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>
          <p>
            <strong>DOB:</strong> {user.dob}
          </p>
        </div>
      </div>

      <div className="profile-details">
        <h3>Personal Information</h3>
        <div className="info-grid">
          <p>
            <strong>Address:</strong> {user.address}
          </p>
          <p>
            <strong>City:</strong> {user.city}
          </p>
          <p>
            <strong>Postcode:</strong> {user.postcode}
          </p>
        </div>

        <h3>Financial Information</h3>
        <div className="info-grid">
          <p>
            <strong>Monthly Rent:</strong> £{user.rentAmountMonthly}
          </p>
          <p>
            <strong>Credit Balance:</strong> {user.creditsBalance}
          </p>
        </div>

        <h3>Account Metadata</h3>
        <div className="info-grid">
          <p>
            <strong>Account Created:</strong> {user.createdAt}
          </p>
          <p>
            <strong>Last Updated:</strong> {user.updatedAt}
          </p>
        </div>
      </div>

      <div className="profile-actions">
        <button>Edit Profile</button>
        <button>View Credit History</button>
      </div>
    </div>
  );
}
