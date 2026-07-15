import { SignUpForm } from "../../../components/auth-components/sign-up-form";
import GoogleSignInButton from "../../../components/auth-components/google-sign-in-button";

export default function SignUpPage() {
  return (
    <main className="max-w-md mx-auto">
      <h1>Sign Up</h1>

      <SignUpForm />

      <div className="my-4">
        <GoogleSignInButton />
      </div>
    </main>
  );
}
