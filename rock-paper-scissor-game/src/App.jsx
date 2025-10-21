import React, { useState } from 'react';
  //rock beat scissor => scissor beats paper => paper beats rock 
export default function App() {
  const [gameResult, setGameResult] = useState('');

  const onChangeOptions = (e) => {
    console.log('user Option', e.target.value);

    const userOption =
      e.target.value === 'rock' ? 1 : e.target.value === 'scissor' ? 2 : 3;
    const computerValue = getComputerSelectedOption();
    console.log('computerValue', computerValue);
    if (computerValue === userOption) {
      setGameResult('Game tied');
      console.log('g1');
    } else if (
      (userOption === 1 && computerValue === 2) ||
      (userOption === 2 && computerValue === 3) ||
      (userOption === 3 && computerValue === 1)
    ) {
      setGameResult('You win!, congratulations');
    } else {
      setGameResult('Computer wins!, bad luck try next time!');
    }
  };

  const getComputerSelectedOption = () => {
    return Math.floor(Math.random() * 3);
  };

  return (
    <>
      <h1>Rock, Paper and Scissor Game</h1>
      <label>Select your option:</label>
      <br />
      <select onChange={(event) => onChangeOptions(event)}>
        <option value="rock"> Rock</option>
        <option value="paper"> Paper</option>
        <option value="scissor"> Scissor</option>
      </select>
      <br />
      <div>{gameResult !== '' && <h4> Game result is: {gameResult}</h4>}</div>
    </>
  );
}
