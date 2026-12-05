export class SplitSecondStopwatch {
  constructor(command, beginState, endState) {
    this._state = 'ready';
    this._currentLap = 0;
    this._previousLaps = [];
  }

  _formatTime(duration) {
    const hours = Math.floor(duration / 3600);
    const minutes = Math.floor((duration % 3600) / 60);
    const seconds = Math.floor(duration % 60);

    const pad = (num) => num.toString().padStart(2, '0');
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }

  _parseTime(durationString) {
    const [hours, minutes, seconds] = durationString.split(':').map(Number);
    return (hours * 3600) + (minutes * 60) + seconds;
  }

  get state() {
    return this._state;
  }

  get currentLap() {
    return this._formatTime(this._currentLap);
  }

  get total() {
    const totalSeconds = this._previousLaps.reduce((sum, cur) => sum + cur, 0) + this._currentLap;
    return this._formatTime(totalSeconds);
  }

  get previousLaps() {
    return this._previousLaps.map(lap => this._formatTime(lap));
  }

  start() {
    if (this._state === 'running') {
      throw new Error('cannot start an already running stopwatch');
    }
    this._state = 'running';
  }

  stop() {
    if (this._state !== 'running') {
      throw new Error('cannot stop a stopwatch that is not running');
    }
    this._state = 'stopped';
  }

  lap() {
    if (this._state !== 'running') {
      throw new Error('cannot lap a stopwatch that is not running');
    }
    this._previousLaps.push(this._currentLap);
    this._currentLap = 0;
  }

  reset() {
    if (this._state !== 'stopped') {
      throw new Error('cannot reset a stopwatch that is not stopped');
    }

    this._state = 'ready';
    this._currentLap = 0;
    this._previousLaps = [];
  }

  advanceTime(duration) {
    if (this._state === 'running') {
      this._currentLap += this._parseTime(duration);
    }
  }
}
