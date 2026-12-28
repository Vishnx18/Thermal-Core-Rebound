# Benchmark
Run npm run bench. On Linux AMD EPYC 9V74, Node 24.24.0, 40 warmups followed by 300 serial study calls including both searches took 0.701 ms median and 1.333 ms p95. Process high-water RSS was 79,752 KiB including runtime. Excludes rendering and startup time. Timing varies with host load.

Method | Candidates including seed | Largest retained set | Peak K
---|---:|---:|---:
Full |3139|60|7.755283
Core-only |217|1|7.344554
At impacts, full search |3139|60|6.511966

Raw measurements in benchmarks/results.json and independent solutions in benchmarks/reference.json.
