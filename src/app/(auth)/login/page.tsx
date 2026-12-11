import AuthCard from "@/modules/auth/components/AuthCard";
import AuthHeading from "@/modules/auth/components/AuthHeading";
export default function LoginPage() {
  return (
    <>
      <AuthHeading>Welcome to Telstar</AuthHeading>
      <AuthCard>
        <p className="mt-2 text-center font-inter text-sm text-text-secondary">
          Sign in to continue
        </p>
      </AuthCard>
    </>
  );
}
