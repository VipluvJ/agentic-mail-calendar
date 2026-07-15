"use client";

import { useState } from "react";
import { authClient } from "../../app/betterAuth/auth-client";

export function SignUpForm() {
  const [name, setName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignUp(event) {
    event.preventDefault();

    const { data, error } = await authClient.signUp.email({
      name,
      email: emailAddress,
      password,
    });

    if (error) {
      console.error(error);
      return;
    }

    console.log(data);
  }

  return (
    <form onSubmit={handleSignUp} className="flex flex-col gap-4">
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={emailAddress}
        onChange={(event) => setEmailAddress(event.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      <button type="submit">Create Account</button>
    </form>
  );
}
