/*
//MAL
interface Bird {
	fly(): void
	run(): void
	swim(): void
	eat(): void
}

*/

interface Bird {
  eat(): void;
}

interface FlyingBird {
  fly(): void;
}

interface RunningBird {
  run(): void;
}

interface SwimmingBird {
  swim(): void;
}

class Tucan implements Bird, FlyingBird {
  public fly() {
    console.log("Volando...");
  }
  public eat() {
    console.log("Comiendo...");
  }
}

class Humminbird implements Bird, FlyingBird {
  public fly() {
    console.log("Volando...");
  }
  public eat() {
    console.log("Comiendo...");
  }
}

class Ostrich implements Bird, RunningBird {
  public eat() {
    console.log("Comiendo...");
  }
  public run() {
    console.log("Corriendo...");
  }
}

class Pengiun implements Bird, SwimmingBird {
  public eat() {
    console.log("Comiendo...");
  }
  public swim() {
    console.log("Nadando...");
  }
}
