import { useState } from 'react'
import './App.css'
import CreatePredictions from './components/CreatePredictions'
import PredictionsList from './components/PredictionLists'
import SamplePredictions from './components/SamplePredictions'

function App() {
  return (
    <>
    <CreatePredictions/> 
    <PredictionsList/> 
    <SamplePredictions/>
    </>
  )
}

export default App
