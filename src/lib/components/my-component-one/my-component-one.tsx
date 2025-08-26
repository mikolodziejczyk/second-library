export function MyComponentOne(props: { isDanger: boolean }) {
  const alertClassName: string = props.isDanger
    ? "alert-danger"
    : "alert-primary";

  return (
    <>
      <div className={`alert ${alertClassName}`} role="alert">
        This is a simple component.
      </div>
    </>
  );
}

export default MyComponentOne;
