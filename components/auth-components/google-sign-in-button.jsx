"use client";

import { authClient } from "../../app/betterAuth/auth-client";

function GoogleSignInButton() {
  async function handleGoogleSignIn() {
    console.log("Button clicked");
    const result = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/betterAuth/dashboard",
    });

    console.log(result);
    // await authClient.signIn.social({
    //   provider: "google",
    // });

    // console.log("This will probably never run");
  }

  return (
    <button
      type="button"
      onClick={handleGoogleSignIn}
      className="w-full rounded-md border px-4 py-2"
    >
      Continue with Google
    </button>
  );
}

export default GoogleSignInButton;
