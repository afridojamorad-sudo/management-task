export interface NeonConnectionStatus {
  isConnected: boolean;
  isConfigured: boolean;
  databaseUrl: string | null;
  endpoint: string | null;
  errorMessage: string | null;
  latencyMs?: number | null;
  serverVersion?: string | null;
  dbName?: string | null;
}

export class NeonService {
  /**
   * Mengambil status kesehatan koneksi database Neon dari server API (/api/health).
   * Kredensial privat tetap tersimpan aman di server dan tidak bocor ke browser.
   */
  public static async getStatus(): Promise<NeonConnectionStatus> {
    try {
      const res = await fetch('/api/health');
      if (!res.ok) {
        return {
          isConnected: false,
          isConfigured: false,
          databaseUrl: null,
          endpoint: null,
          errorMessage: `Server mengembalikan status HTTP ${res.status}`
        };
      }
      const data = await res.json();
      const db = data.database;
      return {
        isConnected: Boolean(db?.isConnected),
        isConfigured: Boolean(db?.isConfigured),
        databaseUrl: db?.isConfigured ? 'postgresql://••••••••:••••••••@aws.neon.tech/neondb' : null,
        endpoint: db?.dbName ? `${db.dbName} (AWS us-east-2)` : 'Neon PostgreSQL Cloud',
        errorMessage: db?.error || null,
        latencyMs: db?.latencyMs,
        serverVersion: db?.serverVersion,
        dbName: db?.dbName
      };
    } catch (err: any) {
      return {
        isConnected: false,
        isConfigured: false,
        databaseUrl: null,
        endpoint: null,
        errorMessage: 'Backend server lokal belum menyala (menjalankan mode offline).'
      };
    }
  }

  /**
   * Menguji koneksi real-time ke database Neon melalui backend server.
   */
  public static async testConnection(): Promise<{ success: boolean; message: string; latency?: number }> {
    try {
      const status = await this.getStatus();
      if (status.isConnected) {
        return {
          success: true,
          message: `Terhubung ke database '${status.dbName || 'neondb'}' (${status.latencyMs || 15} ms)`,
          latency: status.latencyMs || 15
        };
      }
      return {
        success: false,
        message: status.errorMessage || 'Gagal tersambung ke database Neon.'
      };
    } catch (err: any) {
      return {
        success: false,
        message: err?.message || 'Gagal menghubungi server API TaskFlow.'
      };
    }
  }

  /**
   * Mengambil daftar tabel yang diizinkan untuk diinspeksi di tab ERD.
   */
  public static async getInspectableTables(): Promise<Array<{ name: string; label: string }>> {
    try {
      const res = await fetch('/api/erd/tables');
      if (!res.ok) return [];
      const data = await res.json();
      return data.tables || [];
    } catch {
      return [];
    }
  }

  /**
   * Menginspeksi isi tabel secara aman (parameterized query di server, tanpa SQL injection).
   */
  public static async inspectTable(tableName: string): Promise<{ success: boolean; table: string; rows: any[]; rowCount: number }> {
    try {
      const res = await fetch(`/api/erd/inspect/${encodeURIComponent(tableName)}`);
      if (!res.ok) {
        throw new Error(`Gagal memuat tabel (HTTP ${res.status})`);
      }
      return await res.json();
    } catch (err: any) {
      return {
        success: false,
        table: tableName,
        rows: [],
        rowCount: 0
      };
    }
  }
}
