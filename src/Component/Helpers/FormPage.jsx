import { useState, useActionState, useEffect } from "react";

export default function FormPage() {
  // 1. Controlled state for live UI updates
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);

  // Local state to control message visibility
  const [showMessage, setShowMessage] = useState(false);

  // 2. Action function (receives previousState first, then formData)
  const updateProfile = async (prevState, formData) => {
    const dataname = formData.get("username");
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setUser(dataname);

    if (!dataname || dataname.length < 4) {
      // Return error state; controlled input keeps its typed value!
      return {
        error: "Username must be at least 3 characters.",
        success: false,
      };
    }

    // IMPORTANT: React does NOT auto-reset controlled inputs on action submit.
    // You must manually reset state if you want to clear the form.
    // Only reset controlled state when submission succeeds
    setUsername("");
    return { error: null, success: true };
  };

  // 3. Initialize useActionState(actionFn, initialState)
  const [state, formAction, isPending] = useActionState(updateProfile, {
    error: null,
    success: false,
  });

  // Trigger a timer whenever 'state' updates
  useEffect(() => {
    if (state.error || state.success) {
      setShowMessage(true);
      // 120000 ms = 2 minutes (use 5000 for 5 seconds)
      const timer = setTimeout(() => {
        setShowMessage(false);
      }, 2500);

      // Cleanup timer if the component unmounts or user submits again
      return () => clearTimeout(timer);
    }
  }, [state]);

  return (
    <div>
      <form action={formAction}>
        <div style={{ marginLeft: "10%" }}>
          <h1>Register</h1>
        </div>

        <label>Username</label>
        <input
          type="text"
          name="username" // Required for FormData to pick it up
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={isPending}
        />
        <br />
        <small>{username.length} chars</small>

        {/* Display error or success returned from useActionState */}
        {showMessage && state.error && <p>{state.error}</p>}
        {showMessage && state.success && <p>Saved successfully!</p>}

        <button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </div>
  );
}
