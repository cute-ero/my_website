// The rules of the PDF scheduler, as they are in the real one: every job says how much memory it
// needs, and only what fits is started. A job that needs over half of it is big. Those go one at a
// time, and the small ones share the room beside it.
export const BUDGET = 1500;
export const MOST_JOBS = 6;

export interface Job {
  id: number;
  memory: number;
  // How long it takes, and how long it has been going.
  seconds: number;
  gone: number;
}

export const isBig = (job: Job) => job.memory > BUDGET / 2;
const memoryOf = (jobs: Job[]) => jobs.reduce((sum, job) => sum + job.memory, 0);

export class Scheduler {
  waiting: Job[] = [];
  running: Job[] = [];
  private made = 0;

  get used() {
    return memoryOf(this.running);
  }

  get isIdle() {
    return this.waiting.length + this.running.length === 0;
  }

  add(memory: number, seconds: number) {
    this.waiting.push({ id: this.made, memory, seconds, gone: 0 });
    this.made += 1;
  }

  step(seconds: number) {
    for (const job of this.running) job.gone += seconds;
    this.running = this.running.filter((job) => job.gone < job.seconds);
    this.startSmall();
    this.startBig();
  }

  private start(job: Job) {
    this.waiting = this.waiting.filter((other) => other !== job);
    this.running.push(job);
  }

  private startBig() {
    const next = this.waiting.find(isBig);
    if (!next || this.running.some(isBig)) return;
    if (this.used + next.memory <= BUDGET && this.running.length < MOST_JOBS) this.start(next);
  }

  // The room of the big job that is going, and of a big one ahead in line, is kept for it. A small
  // job too heavy for the rest steps aside for the lighter ones behind it. One that only waits for
  // other small jobs to end holds the line, so nobody passes it for ever.
  private startSmall() {
    const going = this.running.find(isBig);
    const next = this.waiting.find(isBig);
    for (const job of this.waiting.filter((job) => !isBig(job))) {
      const ahead = next && next.id < job.id ? next : undefined;
      const room = BUDGET - Math.max(going?.memory ?? 0, ahead?.memory ?? 0);
      if (job.memory > room) continue;

      const isPlaceKept = ahead !== undefined && going === undefined;
      const most = isPlaceKept ? MOST_JOBS - 1 : MOST_JOBS;
      const used = memoryOf(this.running.filter((other) => !isBig(other)));
      if (this.running.length >= most || used + job.memory > room) return;
      this.start(job);
    }
  }
}
