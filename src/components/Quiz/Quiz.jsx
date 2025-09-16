import React, { useRef, useState, useEffect } from 'react'
import './Quiz.css'
import { data } from '../../assets/data'

const Quiz = () => {
  const [index, setIndex] = useState(0)
  const [lock, setLock] = useState(false)
  const [score, setScore] = useState(0)
  let [result, setResult] = useState(false);

  const question = data[index]

  const Option1 = useRef(null)
  const Option2 = useRef(null)
  const Option3 = useRef(null)
  const Option4 = useRef(null)

  const optionRefs = [Option1, Option2, Option3, Option4]

  // Clear classes and unlock when index (question) changes
  useEffect(() => {
    optionRefs.forEach(ref => {
      if (ref.current) ref.current.classList.remove('correct', 'wrong')
    })
    setLock(false)
  }, [index]) // runs each time you move to a new question

  const checkAns = (e, ans) => {
    if (lock) return // already answered this question
    setLock(true)

    const clicked = e.currentTarget // safer than e.target

    if (question.ans === ans) {
      clicked.classList.add('correct')
      setScore(prev => prev + 1)
    } else {
      clicked.classList.add('wrong')
      const correctRef = optionRefs[question.ans - 1]
      if (correctRef && correctRef.current) {
        correctRef.current.classList.add('correct')
      }
    }
  }

  const next = () => {
    if(lock===true){
        if(index===data.length-1){
            setResult(true);
            alert(`Quiz Completed 🎉\nScore: ${score} / ${data.length}`);
            return;
        }
        setIndex(++index);
        setQuestion(data[index]);
        setLock(false);
        
    }
  }

  const handleNext = () => {
    if (index < data.length - 1) {
      setIndex(i => i + 1)
    } else {
      alert(`Quiz Completed 🎉\nScore: ${score} / ${data.length}`)
    }
  }

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />

      <h2>{index + 1}. {question.question}</h2>
      <ul>
        <li ref={Option1} onClick={(e) => checkAns(e, 1)}>{question.option1}</li>
        <li ref={Option2} onClick={(e) => checkAns(e, 2)}>{question.option2}</li>
        <li ref={Option3} onClick={(e) => checkAns(e, 3)}>{question.option3}</li>
        <li ref={Option4} onClick={(e) => checkAns(e, 4)}>{question.option4}</li>
      </ul>

      {/* disable next until the user answers the current question */}
      <button onClick={handleNext} disabled={!lock}>Next</button>

      <div className="index">{index + 1} of {data.length} questions</div>
    </div>
    
  )
}

export default Quiz
