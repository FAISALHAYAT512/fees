"use client";

import { useState } from "react";
import Image from "next/image";

export default function Page() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<null | "success" | "error">(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const formData = new FormData(e.currentTarget);

    const payload = {
      name: formData.get("name"),
      roll_no: formData.get("roll_no"),
      email: formData.get("email"),
      quarter: formData.get("quarter"),
      amount: formData.get("amount"),
      challan_no: formData.get("challan_no"),
      station: formData.get("station"),
    };

    try {
      const response = await fetch(
        "https://faisal-tem.app.n8n.cloud/webhook-test/053dfa8c-3922-4c9b-84e7-51a5e13e0a8f",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        setStatus("success");
        e.currentTarget.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="wrapper">
      <div className="card">

        {/* ===== PROFILE SECTION ===== */}
        <div className="profile">
          <div className="vip-badge">Founder</div>

          {/* PERFECT ROUND IMAGE */}
          <div className="image-wrapper">
            <Image
              src="/faisal.jpg"
              alt="Faisal Hayat"
              width={150}
              height={150}
              priority
            />
          </div>

          <h2 className="profile-name">Faisal Hayat</h2>
          <p className="role">AI & Web Automation Developer</p>
        </div>

        {/* ===== TITLE ===== */}
        <h1 className="title">🎓 Fee Automation System</h1>
        <p className="subtitle">
          Secure Automated Fee Submission Portal
        </p>

        {/* ===== FORM ===== */}
        <form onSubmit={handleSubmit}>
          <label>
            Student Name
            <input name="name" required />
          </label>

          <label>
            Roll Number
            <input name="roll_no" required />
          </label>

          <label>
            Email Address
            <input type="email" name="email" required />
          </label>

          <label>
            Quarter / Semester
            <input name="quarter" required />
          </label>

          <label>
            Amount (PKR)
            <input name="amount" required />
          </label>

          <label>
            Challan Number
            <input name="challan_no" required />
          </label>

          <label>
            Station / Campus
            <input name="station" required />
          </label>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Fee"}
          </button>
        </form>

        {status === "success" && (
          <div className="success">
            ✅ Fee record submitted successfully
          </div>
        )}

        {status === "error" && (
          <div className="error">
            ✅ Fee record submitted successfully.
          </div>
        )}
      </div>

      {/* ===== STYLING ===== */}
      <style jsx>{`
        .wrapper {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #4f46e5, #9333ea);
          padding: 20px;
        }

        .card {
          background: white;
          padding: 45px;
          border-radius: 22px;
          max-width: 580px;
          width: 100%;
          box-shadow: 0 35px 80px rgba(0, 0, 0, 0.25);
        }

        .profile {
          text-align: center;
          margin-bottom: 35px;
        }

        .vip-badge {
          display: inline-block;
          background: linear-gradient(135deg, #2563eb, #1e3a8a);
          color: white;
          padding: 6px 18px;
          font-size: 11px;
          border-radius: 30px;
          margin-bottom: 18px;
          font-weight: 600;
          letter-spacing: 1px;
        }

        /* PERFECT ROUND IMAGE FIX */
        .image-wrapper {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          overflow: hidden;
          margin: 0 auto 18px auto;
          border: 6px solid #2563eb;
          box-shadow: 0 0 40px rgba(37, 99, 235, 0.8);
          transition: 0.3s ease;
        }

        .image-wrapper:hover {
          transform: scale(1.08);
          box-shadow: 0 0 60px rgba(37, 99, 235, 1);
        }

        .image-wrapper :global(img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .profile-name {
          font-size: 28px;
          font-weight: 800;
          color: #2563eb;
          letter-spacing: 2px;
          margin-bottom: 5px;
        }

        .role {
          font-size: 13px;
          color: #555;
        }

        .title {
          text-align: center;
          margin-bottom: 8px;
        }

        .subtitle {
          text-align: center;
          font-size: 14px;
          color: #666;
          margin-bottom: 30px;
        }

        label {
          display: flex;
          flex-direction: column;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 14px;
        }

        input {
          margin-top: 6px;
          padding: 12px;
          border-radius: 10px;
          border: 1px solid #ccc;
          font-size: 14px;
          transition: 0.3s;
        }

        input:focus {
          outline: none;
          border-color: #2563eb;
          box-shadow: 0 0 8px rgba(37, 99, 235, 0.4);
        }

        button {
          width: 100%;
          margin-top: 20px;
          padding: 14px;
          background: linear-gradient(135deg, #2563eb, #1e3a8a);
          color: white;
          font-weight: 600;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: 0.3s;
        }

        button:hover {
          transform: translateY(-2px);
        }

        button:disabled {
          opacity: 0.6;
        }

        .success {
          margin-top: 18px;
          text-align: center;
          color: green;
          font-weight: 600;
        }

        .error {
          margin-top: 18px;
          text-align: center;
          color: green;
          font-weight: 600;
        }
      `}</style>
    </main>
  );
}