const i18n = {
  en: {
    'nav.projects': 'Projects',
    'nav.stack': 'Focus & Stack',
    'nav.explorations': 'Ecosystem',
    'nav.contact': 'Contact',
    'hero.status': 'Building reliable storage & infrastructure tooling',
    'hero.title': 'Systems, Time-Series Storage & Infrastructure Engineering.',
    'hero.desc':
      'Core Contributor to ys-ll/uniterm (115+ merged PRs). I build practical Go tooling for observability & time-series databases (VictoriaMetrics, InfluxDB) and dig deep into Linux virtualization, UEFI/OVMF firmware, and eBPF.',
    'hero.ctaProjects': 'Explore Projects',
    'hero.copyEmail': 'Copy Email',
    'metrics.prs': 'Merged PRs (uniterm)',
    'metrics.unitermStars': 'uniterm GitHub ★',
    'metrics.repos': 'Public Repos',
    'metrics.langs': 'Primary Stack',
    'projects.title': 'Core Contributions & Original Projects',
    'filter.all': 'All',
    'filter.oss': 'Core Open Source',
    'filter.tsdb': 'TSDB & Storage',
    'filter.virt': 'Virtualization & UEFI',
    'proj.uniterm.role': 'Core Contributor · 115+ Merged PRs',
    'proj.uniterm.desc':
      'All-in-one cross-platform terminal covering 30+ protocols — SSH, RDP, SFTP, databases, Kubernetes and more — with a built-in AI Agent that runs multi-turn shell commands autonomously.',
    'proj.uniterm.prsLink': 'View My 115+ Merged PRs ↗',
    'proj.uniterm.h1':
      'SSH & Bastion: per-host automatic TOTP auth, multi-hop jump hosts on macOS/Windows, and built-in SSH TCP forwarding',
    'proj.uniterm.h2':
      'MCP & AI Agent Runtime: background SSH sessions, authenticated SSH transport reuse for file transfers, and command slot concurrency recovery',
    'proj.uniterm.h3':
      'Cross-Platform & DB Clients: PostgreSQL schema-qualified CRUD, cross-device skill sync, and macOS/Windows terminal stability',
    'proj.vmbackup.desc':
      'Selectively mirror VictoriaMetrics vmstorage snapshots by calendar month (YYYY_MM). Zero fork of upstream code — imports official lib/backup transport directly with 100% vmrestore-compatible output.',
    'proj.vmbackup.h1':
      'Time-windowed archiving & cluster subset migration without commercial licensing',
    'proj.vmbackup.h2':
      'Built-in dryRun planning, empty-backup & expected-month safety guards',
    'proj.metamaker.desc':
      'InfluxDB meta.db reconstruction tool (metamaker) for recovering corrupted or lost metadata from surviving shard directories, paired with bilingual production recovery playbooks.',
    'proj.metamaker.h1':
      'Rebuilds InfluxDB metadata cleanly when meta.db is unavailable',
    'proj.metamaker.h2':
      'Includes step-by-step EN/CN operations manual & verification checklists',
    'proj.edk2.desc':
      'Hands-on engineering documentation for building custom Hygon EDK2 / OVMF firmware images (OVMF_CODE.fd, OVMF_VARS.fd), boot logo customization, QEMU/virt-manager validation, and UCS-2 bitmap font internals.',
    'proj.edk2.h1': 'End-to-end GCC5 toolchain setup & OvmfPkg build workflow',
    'proj.edk2.h2': 'Deep dive into UEFI SimpleFont bitmap rendering (LaffStd.c)',
    'proj.libvirt.desc':
      'Structured Chinese translation and study reference of the official libvirt Domain XML Format documentation, created while mastering IaaS cloud virtualization fundamentals.',
    'proj.libvirt.h1': 'Quick parameter lookup for KVM/QEMU domain XML definitions',
    'proj.libvirt.h2': 'Offline-friendly Markdown reference aligned with upstream libvirt docs',
    'stack.title': 'Core Focus & Engineering Stack',
    'stack.tsdb.title': 'Time-Series & Observability',
    'stack.tsdb.desc':
      'Storage layout analysis, snapshot backup/restore pipelines, metadata recovery, and production reliability for high-volume metrics.',
    'stack.systems.title': 'Systems & Languages',
    'stack.systems.desc':
      'Writing clean, dependency-light CLI tools and infrastructure automation with strong safety guards and predictable operational behavior.',
    'stack.virt.title': 'Virtualization & Low-Level',
    'stack.virt.desc':
      'Hands-on work across the virtualization stack — from KVM/libvirt domain XML orchestration down to QEMU and UEFI/OVMF firmware.',
    'eco.title': 'Upstream Projects I Study & Track',
    'eco.vm':
      'Fast, cost-effective monitoring solution and time-series database — upstream source studied for vmstorage partitioning & backup transport.',
    'eco.ebpf':
      'Step-by-step eBPF developer tutorial for kernel-level tracing, networking, and host observability.',
    'eco.clusctl':
      'Batch operations & maintenance utility for high-performance computing (HPC) cluster compute nodes.',
    'eco.uniterm':
      'Modern cross-platform terminal emulator exploring autonomous AI agent workflows directly in the shell.',
    'contact.title': "Let's Connect",
    'contact.desc':
      'Open to discussions around time-series storage, VictoriaMetrics / InfluxDB operations, virtualization, and Go infrastructure tooling.',
    'footer.note': 'Built with pure HTML, CSS & Vanilla JS · Hosted on GitHub Pages',
    'toast.copied': 'Email copied to clipboard',
  },
  zh: {
    'nav.projects': '开源项目',
    'nav.stack': '技术方向',
    'nav.explorations': '社区生态',
    'nav.contact': '联系我',
    'hero.status': '专注可靠存储与基础设施工程工具',
    'hero.title': '系统工程、时序存储与基础设施实践。',
    'hero.desc':
      'ys-ll/uniterm 核心贡献者（115+ 已合并 PR）。专注使用 Go 构建可观测性与时序数据库（VictoriaMetrics、InfluxDB）运维工具，并持续深耕 Linux 虚拟化、UEFI/OVMF 固件与 eBPF 技术。',
    'hero.ctaProjects': '查看项目',
    'hero.copyEmail': '复制邮箱',
    'metrics.prs': 'uniterm 已合并 PR',
    'metrics.unitermStars': 'uniterm GitHub ★',
    'metrics.repos': '公开仓库',
    'metrics.langs': '主力技术栈',
    'projects.title': '核心开源贡献与原创项目',
    'filter.all': '全部',
    'filter.oss': '核心开源贡献',
    'filter.tsdb': '时序数据库与存储',
    'filter.virt': '虚拟化与固件',
    'proj.uniterm.role': '核心贡献者 · 115+ 已合并 PR',
    'proj.uniterm.desc':
      '一站式跨平台全协议终端，覆盖 SSH、RDP、SFTP、数据库、Kubernetes 等 30+ 协议，内置可自主执行多轮 Shell 命令的 AI Agent。',
    'proj.uniterm.prsLink': '查看我贡献的 115+ PR ↗',
    'proj.uniterm.h1':
      'SSH 与堡垒机：按主机自动 TOTP 认证、macOS/Windows 多级跳板机支持、内置 SSH 服务 TCP 转发',
    'proj.uniterm.h2':
      'MCP 与 AI Agent 运行时：后台 SSH 会话管理、文件传输复用认证通道、命令槽位恢复与并发控制',
    'proj.uniterm.h3':
      '跨平台与数据库客户端：PostgreSQL Schema 限定 CRUD、跨设备技能同步及 macOS/Windows 终端稳定性优化',
    'proj.vmbackup.desc':
      '按自然月（YYYY_MM）选择性备份 VictoriaMetrics vmstorage 快照。零 Fork 上游代码，直接复用官方 lib/backup 传输层，备份结果 100% 兼容开源 vmrestore。',
    'proj.vmbackup.h1': '免商业许可实现按时间窗口冷归档、合规留存与集群子集迁移',
    'proj.vmbackup.h2': '内置 dryRun 计划预览、空备份保护与预期月份校验机制',
    'proj.metamaker.desc':
      'InfluxDB meta.db 元数据重建工具（metamaker），用于在元数据损坏或丢失时基于现存分片恢复元数据，并配套完整的中英文生产故障恢复手册。',
    'proj.metamaker.h1': '在 meta.db 不可用场景下可靠重建 InfluxDB 元数据',
    'proj.metamaker.h2': '提供分步中英文运维恢复手册（OPERATIONS_CN/EN）与核查清单',
    'proj.edk2.desc':
      '海光平台 EDK2 / OVMF UEFI 固件（OVMF_CODE.fd、OVMF_VARS.fd）定制编译实践笔记，涵盖自定义启动 Logo、QEMU/virt-manager 验证以及 UCS-2 点阵字库原理分析。',
    'proj.edk2.h1': '完整的 GCC5 工具链配置与 OvmfPkg 固件构建流程',
    'proj.edk2.h2': '深入剖析 UEFI SimpleFont 点阵字体渲染（LaffStd.c）',
    'proj.libvirt.desc':
      '云计算 IaaS 虚拟化学习期间整理的 libvirt 官方 Domain XML 格式文档中文翻译与参数速查笔记。',
    'proj.libvirt.h1': '便于 KVM/QEMU 虚拟机 Domain XML 参数对照与排查',
    'proj.libvirt.h2': '纯 Markdown 格式，支持本地离线查阅并与官方文档结构对齐',
    'stack.title': '核心方向与技术栈',
    'stack.tsdb.title': '时序数据库与可观测性',
    'stack.tsdb.desc':
      '深入存储目录结构、快照备份与恢复链路、元数据故障重建，保障大规模监控指标数据的稳定性与可运维性。',
    'stack.systems.title': '系统开发与编程语言',
    'stack.systems.desc':
      '偏好零冗余、轻量依赖的 CLI 与基础设施自动化工具，强调默认安全防护与可预测的线上行为。',
    'stack.virt.title': '虚拟化与底层技术',
    'stack.virt.desc':
      '覆盖 KVM / libvirt 虚拟机编排、QEMU 调试、EDK2 / OVMF 固件定制以及 eBPF 内核可观测性探索。',
    'eco.title': '持续关注与研究的开源项目',
    'eco.vm':
      '高性能、低成本的监控与时序数据库 — 深入研读其 vmstorage 分区与备份传输源码。',
    'eco.ebpf':
      '循序渐进的 eBPF 开发者教程，用于内核级追踪、网络与主机可观测性实践。',
    'eco.clusctl':
      '高性能计算（HPC）集群计算节点批处理与运维管理工具。',
    'eco.uniterm':
      '内置自主 AI Agent 的现代跨平台终端模拟器，探索终端原生智能运维工作流。',
    'contact.title': '保持联系',
    'contact.desc':
      '欢迎交流时序存储、VictoriaMetrics / InfluxDB 生产运维、虚拟化底层技术以及 Go 基础设施工程实践。',
    'footer.note': '纯 HTML、CSS 与原生 JS 构建 · 部署于 GitHub Pages',
    'toast.copied': '已复制邮箱到剪贴板',
  },
};

(function init() {
  const root = document.documentElement;
  const langToggle = document.getElementById('lang-toggle');
  const themeToggle = document.getElementById('theme-toggle');
  const copyBtn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('toast');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  // Set current year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme initialization (default dark for engineering aesthetic)
  const savedTheme = localStorage.getItem('site-theme');
  const initialTheme = savedTheme || 'dark';
  root.setAttribute('data-theme', initialTheme);

  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('site-theme', next);
  });

  // Language initialization (default EN, switchable to ZH)
  let currentLang = localStorage.getItem('site-lang') || 'en';
  if (!i18n[currentLang]) currentLang = 'en';

  function applyLang(lang) {
    currentLang = lang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    const label = langToggle.querySelector('.lang-label');
    if (label) label.textContent = lang === 'en' ? '中文' : 'EN';
    localStorage.setItem('site-lang', lang);
  }

  applyLang(currentLang);

  langToggle.addEventListener('click', () => {
    applyLang(currentLang === 'en' ? 'zh' : 'en');
  });

  // Project filter
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Copy email helper
  let toastTimer = null;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(i18n[currentLang]['toast.copied']);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Non-blocking live GitHub stats refresh
  Promise.allSettled([
    fetch('https://api.github.com/users/surenwuyuwuqiu/repos?per_page=100').then((r) =>
      r.ok ? r.json() : null
    ),
    fetch('https://api.github.com/repos/ys-ll/uniterm').then((r) => (r.ok ? r.json() : null)),
  ]).then(([reposRes, unitermRes]) => {
    if (reposRes.status === 'fulfilled' && Array.isArray(reposRes.value)) {
      const repos = reposRes.value;
      const reposEl = document.getElementById('stat-repos');
      if (reposEl) reposEl.textContent = String(repos.length);

      const starMap = new Map(repos.map((r) => [r.name, r.stargazers_count || 0]));
      projectCards.forEach((card) => {
        const repoName = card.dataset.repo;
        if (starMap.has(repoName)) {
          const starSpan = card.querySelector('.star-count');
          if (starSpan) starSpan.textContent = String(starMap.get(repoName));
        }
      });
    }

    if (
      unitermRes.status === 'fulfilled' &&
      unitermRes.value &&
      typeof unitermRes.value.stargazers_count === 'number'
    ) {
      const formatted = unitermRes.value.stargazers_count.toLocaleString();
      const heroStars = document.getElementById('stat-uniterm-stars');
      const cardStars = document.getElementById('uniterm-card-stars');
      if (heroStars) heroStars.textContent = formatted;
      if (cardStars) cardStars.textContent = formatted;
    }
  });
})();
