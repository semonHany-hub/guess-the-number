import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-guess-number',
  imports: [CommonModule, FormsModule],
  templateUrl: './guess-number.component.html',
  styleUrl: './guess-number.component.scss',
})
export class GuessNumberComponent {
  guessedNum?: number;
  secretNum: number = this.generateRandomNumber();
  private static readonly MaxNumber = 100;
  private static readonly Maxtrials = 10;
  leftTrials: number = 10;
  feedbackMessage: string = '';
  gameOver: boolean = false;

  generateRandomNumber(): number {
    return Math.floor(Math.random() * GuessNumberComponent.MaxNumber) + 1; //Math.random() returns a floating-point number in the range [0, 1) (including 0 but excluding 1).
  }

  isValidNumber(): boolean {
    if (
      !(
        this.guessedNum != undefined &&
        this.guessedNum >= 1 &&
        this.guessedNum <= 100
      )
    ) {
      this.feedbackMessage = 'enter a number between 1 and 100';
      return false;
    }
    return true;
  }

  submitGuess() {
    this.leftTrials--;
    if (this.guessedNum === this.secretNum) this.endGame(true);
    else if (this.leftTrials === 0) this.endGame(false);
    else if (this.guessedNum != undefined && this.guessedNum < this.secretNum)
      this.feedbackMessage = `${this.guessedNum} is too low! ${this.leftTrials} left trials`;
    else
      this.feedbackMessage = `${this.guessedNum} is too high! ${this.leftTrials} left trials`;
  }

  endGame(isWin: boolean) {
    this.gameOver = true;
    this.feedbackMessage = isWin
      ? 'congratulations, you did it!'
      : `sorry, game is over! the secret number was ${this.secretNum}`;
  }
  resetGame() {
    this.leftTrials = GuessNumberComponent.Maxtrials;
    this.gameOver = false;
    this.secretNum = this.generateRandomNumber();
    this.feedbackMessage = 'enter a number between 1 and 100';
  }
}