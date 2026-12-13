import Button from "./Button";

export default function IconButton({
  label,
  children,
  className = "",
  ...props
}) {
  return (
    <Button
      variant="icon"
      className={`icon-button ${className}`}
      aria-label={label}
      title={label}
      {...props}
    >
      <span aria-hidden="true">{children}</span>
    </Button>
  );
}