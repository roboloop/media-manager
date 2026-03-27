import notifier from 'node-notifier';

export function createNotifyPlugin(totalBuilds) {
  let started = 0;
  let closed = 0;
  let firstError = null;
  let cycleOpen = false;

  function resetCycle() {
    started = 0;
    closed = 0;
    firstError = null;
    cycleOpen = true;
  }

  function getErrorMessage(err) {
    if (!err) return 'Build failed';
    if (typeof err.message === 'string' && err.message.length > 0) {
      return err.message;
    }
    return String(err);
  }

  function maybeNotify() {
    if (!cycleOpen) return;
    if (started < totalBuilds) return;
    if (closed < totalBuilds) return;

    notifier.notify({
      title: 'Rollup',
      message: firstError
        ? `Build failed: ${getErrorMessage(firstError)}`
        : 'Build succeeded',
    });

    cycleOpen = false;
  }

  return function notifyPlugin() {
    return {
      name: 'notify-once',

      buildStart() {
        if (!cycleOpen) {
          resetCycle();
        }
        started += 1;
      },

      buildEnd(error) {
        if (error && !firstError) {
          firstError = error;
        }
      },

      closeBundle(error) {
        if (error && !firstError) {
          firstError = error;
        }

        closed += 1;
        maybeNotify();
      },
    };
  };
}
