"use client";

import { useAuth } from "@/components/AuthProvider";

export default function SettingsPage() {
  const { logout } = useAuth();

  return (
    <main className="min-h-screen bg-ink-50 px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-ink-900">
          Account Settings
        </h1>

        <p className="mt-2 text-ink-500">
          Manage your Subly account.
        </p>

        <div className="card mt-8 p-6">
          <h2 className="text-lg font-bold text-ink-900">
            Account
          </h2>

          <p className="mt-2 text-sm text-ink-500">
            Manage your account and access.
          </p>

          <button
            type="button"
            onClick={logout}
            className="btn-secondary mt-5"
          >
            Log out
          </button>
        </div>

        <div className="card mt-6 p-6">
          <h2 className="text-lg font-bold text-ink-900">
            Application Information
          </h2>

          <p className="mt-2 text-sm text-ink-500">
            Application: Subly AI Subtitle Generator
          </p>

          <p className="mt-1 text-sm text-ink-500">
            Version: 1.0
          </p>
        </div>
      </div>
    </main>
  );
}