import { SignInForm } from "../../../components/auth-components/sign-in-form";
import GoogleSignInButton from "../../../components/auth-components/google-sign-in-button";

export default function SignInPage() {
  return (
    <main className="max-w-md mx-auto">
      <h1>Sign In</h1>

      <SignInForm />

      <div className="my-4">
        <GoogleSignInButton />
      </div>
    </main>
  );
}
