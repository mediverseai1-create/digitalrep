import AuthForm from "../AuthForm";
import { login } from "../actions";

export default function Page({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  return <AuthForm searchParams={searchParams} action={login} title="Welcome back" submit="Log in" fields={[["email","Email","email"],["password","Password","password"]]} links={[["Create an account","/signup"],["Forgot your password?","/forgot-password"]]} />;
}
