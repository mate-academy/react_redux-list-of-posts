function read<T>(key: string): T | null {
  try {
    const data = window.localStorage.getItem(key);

    return data !== null ? (JSON.parse(data) as T) : null;
  } catch {
    return null;
  }
}

function write<T>(key: string, data: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ігноруємо помилки доступу до localStorage або перевищення квоти
  }
}

export function init<T>(key: string, initialData: T): void {
  if (read<T>(key) === null) {
    write(key, initialData);
  }
}
