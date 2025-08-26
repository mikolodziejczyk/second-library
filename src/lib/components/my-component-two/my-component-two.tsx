import "./my-component-two.scss";

export function MyComponentTwo(props: { isSuccess: boolean }) {
  const alertClassName: string = props.isSuccess
    ? "alert-success"
    : "alert-primary";

  return (
    <>
      <div className={`component-two alert ${alertClassName}`} role="alert">
        This is a second component.
      </div>
    </>
  );
}

export default MyComponentTwo;
