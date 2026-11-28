/** `admin.components.beforeLogin`: the eyebrow and heading above the sign-in form. */
export default function LoginIntro() {
  return (
    <header className="tw-auth-intro">
      <p className="tw-eyebrow">Sign in</p>
      <h1 className="tw-auth-intro__title">Welcome back.</h1>
    </header>
  )
}
