export class HealthService {
  uptime(): number {
    return process.uptime();
  }
}
