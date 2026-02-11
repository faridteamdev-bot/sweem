export default function AuthLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="neo rounded-3xl p-8 w-full max-w-md">
        <div className="animate-pulse space-y-6">
          <div className="w-16 h-16 rounded-full bg-muted mx-auto" />
          <div className="h-8 bg-muted rounded-xl w-3/4 mx-auto" />
          <div className="h-4 bg-muted rounded-lg w-full" />
          <div className="h-16 bg-muted rounded-xl w-full" />
          <div className="h-12 bg-muted rounded-xl w-full" />
        </div>
      </div>
    </div>
  )
}
