import {useRef} from 'react'

const HookUseImperativeHandle = () => {

    const componentRef = useRef()

  return (
    <div>
        <h2>useImperativeHandle</h2>
        <SomeComponent ref={componentRef} />
        <button onClick={() => componentRef.current.validate()}>Validate</button>
        <hr />
    </div>
  )
}

export default HookUseImperativeHandle