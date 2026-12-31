import { Frames } from '../../lib/frames';
import { BUDGET, isBig, Scheduler, type Job } from './scheduler';

// What the real jobs need, in MB, and how long they take here.
const BIG_JOB = 1050;
const SMALL_JOBS = [300, 450, 200];
const SECONDS = 1.3;

// More than this many in line would not fit on the page.
const MOST_WAITING = 40;

/** The scheduler at work, to be drawn. */
export class Jobs {
  waiting = $state.raw<Job[]>([]);
  running = $state.raw<Job[]>([]);
  #scheduler = new Scheduler();
  #frames = new Frames((seconds) => this.#step(seconds));
  #smallOnes = 0;

  used = $derived(this.running.reduce((sum, job) => sum + job.memory, 0));

  // The big job stands at the bottom, and the others on top of each other.
  blocks = $derived.by(() => {
    const stack = [...this.running.filter(isBig), ...this.running.filter((job) => !isBig(job))];
    return stack.map((job, i) => {
      const under = stack.slice(0, i).reduce((sum, other) => sum + other.memory, 0);
      return { ...job, isLarge: isBig(job), bottom: (under / BUDGET) * 100, height: (job.memory / BUDGET) * 100 };
    });
  });

  addLarge() {
    this.#add(BIG_JOB);
  }

  addSmall() {
    if (this.#add(SMALL_JOBS[this.#smallOnes % SMALL_JOBS.length])) this.#smallOnes += 1;
  }

  stop() {
    this.#frames.stop();
  }

  #add(memory: number): boolean {
    if (this.#scheduler.waiting.length >= MOST_WAITING) return false;
    this.#scheduler.add(memory, SECONDS);
    this.waiting = [...this.#scheduler.waiting];
    this.#frames.start();
    return true;
  }

  #step(seconds: number): boolean {
    this.#scheduler.step(seconds);
    this.waiting = this.#scheduler.waiting;
    this.running = this.#scheduler.running.map((job) => ({ ...job }));
    return !this.#scheduler.isIdle;
  }
}
