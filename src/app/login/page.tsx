import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/src/lib/authOptions";
import ErrorContent from "../../components/ErrorContent/ErrorContent";
import AutoSignIn from "../../components/AutoSignIn/AutoSignIn";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; error_description?: string }>;
}) {
  const { error, error_description } = await searchParams;
  const session = await getServerSession(authOptions);

  // If already logged in, go to dashboard
  if (session) {
    redirect("/dashboard");
  }

  // If there's an error in the URL, show the error UI
  if (error || error_description) {
    return (
      <ErrorContent
        error={error_description || error || "An error occurred."}
      />
    );
  }

  // Otherwise, trigger the sign-in flow immediately
  return <AutoSignIn />;
}
