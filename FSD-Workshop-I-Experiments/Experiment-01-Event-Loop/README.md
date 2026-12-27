# Experiment 1: Node.js Event-Driven Programming and Event Loop
**Aim:** Create greet/exit custom events, simulate click listeners and observe event-loop callbacks.

## Run
```bash
npm install
node event-demo.js
```

## Expected result
Greeting and exit messages and both click listeners are printed. Synchronous start/end appear before queued callbacks; `process.nextTick` runs before event-loop callbacks. From the main module, `setTimeout(0)` and `setImmediate()` may appear in either order.
