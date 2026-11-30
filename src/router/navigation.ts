let appNavigationInProgress = false;

export function isAppNavigationInProgress(): boolean {
  return appNavigationInProgress;
}

export async function navigateWithinApp<T>(navigate: () => Promise<T>): Promise<T> {
  appNavigationInProgress = true;

  try {
    return await navigate();
  } finally {
    appNavigationInProgress = false;
  }
}
