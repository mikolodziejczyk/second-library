import "./third-component.scss";

export function ThirdComponent() {
  // var a = 1;
  // if (a == 2) console.log("test");
  // let b: Array<string> = ["a"];
  // var v = 1; // no-var (→ let) + no-extra-semi

  // hooks rule test
  // if (a > 2) {
  //   useEffect(() => {
  //     console.log("Hello from use effect.");
  //   });
  // }
  // console.log("sum is " + v + neverReassigned) // prefer-template (→ `sum is ${v}${neverReassigned}`)
  //
  //

  return (
    <>
      <div className="second-library-third-component">
        <p>
          <b>This is a third-component</b> Hello from node module!{" "}
          <i>Version 2.</i>
        </p>
      </div>
      <div className="alert alert-primary" role="alert">
        A simple primary alert—check it out!
      </div>
    </>
  );
}
