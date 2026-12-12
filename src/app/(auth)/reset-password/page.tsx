import AuthForm from "../AuthForm";
import { reset } from "../actions";

export default function Page({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  return <AuthForm searchParams={searchParams} action={reset} title="Choose a new password" submit="Save password" fields={[["password","New password","password"]]} links={[["Back to app","/app"]]} />;
}
