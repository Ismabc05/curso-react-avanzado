
import React, { useState } from 'react';

interface StateMachineConfig<WizardState, StepNames extends string> { // va a tener acceso a StepNames y StateType = wizard state
  initialStep: StepNames; // define en qué paso empiezas:
  steps: {
    [key in StepNames] : { // para cada paso tiene una funcion de avanzar
      canAdvance: (state: WizardState) => boolean;
    }
  };
  views: {
    [key in StepNames]: React.ComponentType<{ // Cada paso tiene un componente React asociado.
      state: WizardState;
      setState: React.Dispatch<React.SetStateAction<WizardState>>;
    }>
  }
}

type WizardState = { // (los datos del usuario).
  name: string;
  age: number;
}

type StepNames = "step1" | "step2" | "confirmation"; // Son los nombres posibles de los pasos.











const stateMachineConfig: StateMachineConfig<WizardState, StepNames> = {
  initialStep: "step1",
  steps: {
    step1: {
      canAdvance: (state) => !!state.name
    },
    step2: {
      canAdvance: (state) => !!state.age
    },
    confirmation: {
      canAdvance: () => true
    }
  },
  views: {
    step1: ({ state, setState }) => (
      <div>
        <input
          type="text"
          value={state.name}
          onChange={(e) => setState((prev) => ({...prev, name: e.target.value}))}
          placeholder="Full name"
        />
      </div>
    ),
    step2: ({ state, setState }) => (
      <div>
        <input
          type="number"
          value={state.age}
          onChange={(e) => setState((prev) => ({...prev, age: parseInt(e.target.value)}))}
          placeholder="Full name"
        />
      </div>
    ),
    confirmation: ({ state }) => (
      <div>
        <p>{state.name} is {state.age} years old.</p>
      </div>
    )
  }
}

 // Devuelve el componente React correspondiente al paso actual.
const getStepView = <T, V extends string> (             // T → el tipo del estado (WizardState) V → los nombres de pasos ("step1" | "step2" | "confirmation")
  config: StateMachineConfig<T, V>,
  stepName: V
): React.ComponentType<{state : T, setState: React.Dispatch<React.SetStateAction<T>> }> => config.views[stepName]; // “Dame el componente del paso actual”








const StateMachineWizard = () => {

  const [ wizardState, setWizardState] = useState<WizardState>({name: "", age: 0}) // Guarda los datos del usuario del formulario (tu wizard).
  const [ currentStep, setCurrentStep] = useState<StepNames>(stateMachineConfig.initialStep) // Guarda en qué paso del wizard estás ahora mismo

  const StepComponent = getStepView(stateMachineConfig, currentStep)

  const handleNext = ( ) => {
    const canAdvance = stateMachineConfig.steps[currentStep].canAdvance(wizardState)

    if(canAdvance) {
      if( currentStep === "step1") {
        setCurrentStep("step2")
      } else if(currentStep === "step2") {
        setCurrentStep("confirmation")
      } else {
        alert("You cant move forward yet")
      }
    }
  }

  return (
    <section>
      <h1>State Machine Wizard</h1>
      <StepComponent state={wizardState} setState={setWizardState} />
      {
        currentStep !== "confirmation" && (
          <button onClick={handleNext}>Next</button>
        )
      }
    </section>
  )


  
}

export default StateMachineWizard