import { useFormStatus } from "react-dom";
export default function SubmitBtn() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Logging in..." : "Log In"}
    </button>
  );
}
