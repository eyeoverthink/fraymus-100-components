# FRAYMUS & FRAYNIX: 100 Entity-Components, 100 Tech Problems & Universal Combinator Engine

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![MCP Server: SVA Gate v2.2.4](https://img.shields.io/badge/MCP-SVA--Gate%20v2.2.4%20(Grade%20A)-10b981.svg)](https://mcprush.com/vaughn-scott/sva-gate-mcp)
[![Tools: 59 MCP Tools](https://img.shields.io/badge/Tools-59%20MCP%20Tools-7c3aed.svg)](#the-59-tool-mcp-inventory)
[![Components: 100 ECS Records](https://img.shields.io/badge/Components-100%20Entity--Components-6366f1.svg)](#master-index-of-100-entity-components)
[![Tests: 100% Green](https://img.shields.io/badge/Tests-6%2F6%20Green-brightgreen.svg)](#quickstart--verification)

> *"We are designing electric, programmed components that can be adapted instantly and are infinitely scalable. Re-envisioning construction: adding language models, safety, connectivity, tracking, and truth. We create full digital companies: IP firms, science departments, and research labs that can accomplish anything."*  
> — **Vaughn Scott (`@eyeoverthink`)**

---

## Overview

**`fraymus-100-components`** is the master architectural repository and executable simulator for the **100 FRAYMUS/FRAYNIX Entity-Components**. It bridges:

1. **`@eyeoverthink/sva-gate`**: The zero-dependency cryptographic verification SDK and 6-tool MCP server (MCPRush Grade A, 100 Trust Score).
2. **`fraymus-logic-agent`**: The 36-tool TDQS MCP server running team slots, prompt doctors, and reverse engineering.
3. **`fraymus-comms-protocol`**: The v13 protocol giving agents cryptographic phone numbers, Ed25519 hash-chained outbox ledgers, and skills-by-vote governance.
4. **`Fraynix-Studio` & `FraynixGPT v2`**: The pure Java Entity-Component-System (ECS), JBox2D physics engine, and decoder-only transformer.
5. **iOS Native Edge Architecture**: Apple Secure Enclave hardware key isolation, CoreML ANE quantization, and Whisper acoustic shields.

---

## Quickstart & Verification

Run the test suite and launch the multi-enterprise simulation engine:

```bash
# Clone and enter the repository
git clone https://github.com/eyeoverthink/fraymus-100-components.git
cd fraymus-100-components

# Run the 100-component integrity verification suite (6/6 passing)
npm test

# Run the live 5 Digital Company & Combinator Tournament simulation
npm start
```

---

## Master Index of 100 Entity-Components

Every component is an immutable data record with schema, lifecycle hooks, and deterministic tool bindings.

| ID | Name | Domain | Core Traits | MCP / Tool Binding |
|---|---|---|---|---|
| **C001** | `Ed25519Identity` | Crypto | truth, tracking, connectivity | `sva_mint_receipt` / Secure Enclave |
| **C002** | `MerkleTree` | Crypto | truth, tracking | RFC 6962 Log Inclusion Proofs |
| **C003** | `ReceiptProof` | Crypto | truth, tracking | `sva_verify_receipt` / `SVA-ER/1` |
| **C004** | `OpegGate` | Crypto | truth, safety | `sva_check_opeg` (S0–S4 Gate) |
| **C005** | `HashChainLedger` | Crypto | truth, tracking | Protocol v13 Outbox Chain |
| **C006** | `KeyDerivation` | Crypto | truth, safety | HKDF-SHA256 & AES-256-GCM AAD |
| **C007** | `AttestationTicket` | Crypto | safety, connectivity | Single-use SSE Event Bus Tickets |
| **C008** | `SignerQuorum` | Crypto | truth, governance | Multi-Agent Threshold Signatures |
| **C009** | `HardwareEnclaveLock` | Crypto | truth, safety, mobile | Apple Secure Enclave / TPM |
| **C010** | `AuditTrailEmitter` | Crypto | tracking, truth | Append-Only Cryptographic Log |
| **C011** | `PiiRedactionMask` | Security | safety, privacy | `sva_seal_text` (Typed Placeholders) |
| **C012** | `StreamSealGuard` | Security | safety, privacy, connectivity | `sva_seal_stream` (Chunk Sealer) |
| **C013** | `UnicodeStegoShield` | Security | safety, truth | `sva_scan_unicode_stego` |
| **C014** | `VoiceTranscriptShield`| Security | safety, audio, mobile | `sva_voice_shield` (Whisper Sanitizer)|
| **C015** | `L0ExploitFilter` | Security | safety, execution | `sva_scan_l0_exploits` |
| **C016** | `AdversarialVectorProbe`| Security| safety, reasoning | `sva_run_14_attacks` |
| **C017** | `PathJailBoundary` | Security | safety, execution | Symlink-Safe `realpathSync` Jail |
| **C018** | `SsrfPinnedIp` | Security | safety, connectivity | Pinned IP Non-Private Validator |
| **C019** | `SecretVaultRef` | Security | safety, privacy | Encrypted SQLite KDF/AAD Vault |
| **C020** | `AutoReviewPolicy` | Security | safety, governance | `fraymus_evaluate_auto_review` |
| **C021** | `PromptPrefixCache` | Cognition | efficiency, reasoning | `fraymus_audit_prompt_cache_doctor` |
| **C022** | `EpistemicJudge` | Cognition | truth, reasoning | `sva_epistemic_judge` / `sva_judge_audit`|
| **C023** | `ZeroLlmSkillBinder` | Cognition | efficiency, truth | `sva_crystallize_skill` ($0 Regex Binder)|
| **C024** | `TaskDagScheduler` | Cognition | execution, connectivity | `fraymus_compile_task_dag` |
| **C025** | `ModelTierSelector` | Cognition | efficiency, mobile | `fraymus_recommend_model_fit` |
| **C026** | `RulesBudgetAuditor` | Cognition | efficiency, reasoning | `fraymus_audit_gemini_md` |
| **C027** | `DomainVocabulary` | Cognition | truth, safety | `fraymus_apply_custom_vocab` |
| **C028** | `HebbianMemoryWeights`| Cognition| reasoning, learning | Hebbian Fly Synapse Associator |
| **C029** | `KvCacheBuffer` | Cognition | efficiency, mobile | Byte-Resident KV Cache Pointers |
| **C030** | `ReflectionLedger` | Cognition | tracking, reasoning | Pre/Post Turn Goal Verifier |
| **C031** | `PhoneDirectoryEntry`| Protocol | connectivity, tracking | v13 Registry (`fx-xxxx-xxxx`) |
| **C032** | `InboxBuffer` | Protocol | connectivity, execution | Signed Inbound Queue |
| **C033** | `OutboxStream` | Protocol | connectivity, tracking | Hash-Chained Outbox Stream |
| **C034** | `P2PMessageRouter` | Protocol | connectivity, execution | `fraymus_ask_team_agent` (DFS Guard) |
| **C035** | `SseBroadcastNode` | Protocol | connectivity, mobile | Real-Time `/api/team/events` Bus |
| **C036** | `SkillVotingQuorum` | Protocol | governance, truth | Protocol v13 Skills-by-Vote Hub |
| **C037** | `BandMembership` | Protocol | connectivity, audio | `band_meet_members` (Jam Slot) |
| **C038** | `TailscaleMeshPeer` | Protocol | connectivity, safety | Multi-Host Tailscale Overlay |
| **C039** | `CronScheduleTrigger`| Protocol | execution, tracking | `fraymus_manage_routine` (5-Field Cron)|
| **C040** | `A2aProtocolBridge` | Protocol | connectivity, truth | JSON-RPC 2.0 `tasks/send` Engine |
| **C041** | `Transform2D` | Physics | physics, spatial | Coordinates, Rotation, Scale, Layer |
| **C042** | `Rigidbody2D` | Physics | physics, spatial | JBox2D Mass, Velocity, Damping |
| **C043** | `BoxCollider` | Physics | physics, spatial | AABB/OBB Friction & Restitution |
| **C044** | `CircleCollider` | Physics | physics, spatial | Radial Bounds for Rolling Bodies |
| **C045** | `SpatialPartitionGrid`| Physics | physics, efficiency | Spatial Hash Buckets |
| **C046** | `SceneKnowledgeGraph`| Physics | spatial, reasoning | Authored State Graph (`world.inspect`)|
| **C047** | `SceneUndoHistory` | Physics | tracking, truth | Checkpoint Rollback Stack |
| **C048** | `RaycastSensor` | Physics | spatial, perception | Proximity & Line-of-Sight Arrays |
| **C049** | `GizmoManipulator` | Physics | spatial, execution | Translate/Rotate/Scale Gizmos |
| **C050** | `TilemapGrid` | Physics | spatial, physics | Discrete Tile Collision Grid |
| **C051** | `DirectorCraftCompiler`| Media | media, reasoning | `fraymus_compile_director_craft` |
| **C052** | `CameraMoveTrajectory`| Media | media, spatial | `fraymus_build_camera_move_prompt` |
| **C053** | `MultiAngleEditPlan` | Media | media, truth | `fraymus_plan_multi_angle_edit` |
| **C054** | `ConvergingCinemaMontage`| Media | media, reasoning | `fraymus_compile_converging_cinema_script`|
| **C055** | `CartoonShowBible` | Media | media, truth | `fraymus_compile_cartoon_show_bible` |
| **C056** | `ActingRealismScene` | Media | media, reasoning | `fraymus_compile_acting_realism_scene`|
| **C057** | `OpenTimelineIoTrack`| Media | media, tracking | `fraymus_export_otio` (OTIO Export) |
| **C058** | `ImageBackgroundMask`| Media | media, perception | `fraymus_extract_image_background` |
| **C059** | `SpriteSheetAnimation`| Media | media, spatial | Keyframe Sequences & Durations |
| **C060** | `AsciiVideoSlot` | Media | media, efficiency | `ascii_eval_video` (Luminance Matrix) |
| **C061** | `AudioLoopBuffer` | Audio | audio, execution | `fray_tape_record_loop` |
| **C062** | `StereoMatrixSplitter`| Audio | audio, physics | `fray_tape_split_stereo` (Mid/Side) |
| **C063** | `CentisecondSfxTrack`| Audio | audio, tracking | 10ms Impact SFX Synchronizer |
| **C064** | `DeviceCapturePort` | Audio | audio, connectivity | `fray_tape_list_devices` |
| **C065** | `SynthesizerVoice` | Audio | audio, execution | Oscillator & ADSR Envelopes |
| **C066** | `SpeechToTextStream` | Audio | audio, perception | Local Whisper STT Pipe |
| **C067** | `TextToSpeechPhoneme`| Audio | audio, execution | Local Phoneme Speech Modulator |
| **C068** | `AcousticEnvironment`| Audio | audio, spatial | Room Impulse Response & Reverb |
| **C069** | `AudioSpectrogram` | Audio | audio, perception | Real-time FFT Frequency Bins |
| **C070** | `BeatClockSync` | Audio | audio, tracking | Master MIDI/BPM Jam Pulse |
| **C071** | `ByteEntropyProfile` | REA | reverse_engineering, truth | `fraymus_rea_byte_entropy` |
| **C072** | `BinaryHeaderInspector`| REA | reverse_engineering, safety | `fraymus_rea_inspect_artifact` |
| **C073** | `JavaScriptAstScanner`| REA | reverse_engineering, safety | `fraymus_rea_analyze_javascript` |
| **C074** | `GhidraDecompilationBridge`| REA | reverse_engineering, reasoning | Ghidra Headless Decompiler Bridge |
| **C075** | `DisassemblyChunk` | REA | reverse_engineering, execution | Linear Assembly Opcode Stream |
| **C076** | `ImportExportHash` | REA | reverse_engineering, tracking | Imphash & Export Signature Table |
| **C077** | `StringsExtractor` | REA | reverse_engineering, perception | Filtered Unicode/ASCII Strings |
| **C078** | `FirmwareUnpacker` | REA | reverse_engineering, execution | SquashFS & DeviceTree Unpacker |
| **C079** | `VulnerabilityPattern`| REA | reverse_engineering, safety | AST Security Defect Pattern Matcher |
| **C080** | `DeduplicatedEvidenceBank`| REA | reverse_engineering, truth | Merkle-Indexed Decompiled Cache |
| **C081** | `SecureEnclaveCrypto` | iOS | mobile, truth, safety | Swift CryptoKit Enclave Signer |
| **C082** | `MetalShaderPipeline`| iOS | mobile, efficiency, execution | MSL GPU Compute Pipeline |
| **C083** | `CoreMlInferenceSlot` | iOS | mobile, reasoning, efficiency | Apple Neural Engine (ANE) Runner |
| **C084** | `AppIntentsSiriBridge`| iOS | mobile, connectivity | Siri & Action Button App Intents |
| **C085** | `BackgroundTasksScheduler`| iOS | mobile, execution | `BGProcessingTask` Off-Power Worker |
| **C086** | `HapticFeedbackPattern`| iOS | mobile, perception | CoreHaptics Sensory Confirmation |
| **C087** | `AvFoundationCameraFeed`| iOS | mobile, perception | Zero-Copy Camera Frame Ingest |
| **C088** | `NetworkMeshRelay` | iOS | mobile, connectivity | Network.framework Peer-to-Peer |
| **C089** | `CoreDataPersistence`| iOS | mobile, tracking | Encrypted CoreData / SQLite Store |
| **C090** | `BiometricAuthGate` | iOS | mobile, safety | FaceID / TouchID Gated Tool Invocation|
| **C091** | `ClientDiscoveryBrief`| Agency | agency, reasoning | `fraymus_intake_lead` |
| **C092** | `AgencyQuoteCalculator`| Agency | agency, truth | `fraymus_generate_quote` |
| **C093** | `PremiereReviewPortal`| Agency | agency, connectivity | `fraymus_list_premieres` / `verify` |
| **C094** | `TimelineRevisionTriage`| Agency | agency, truth | `fraymus_triage_revision` |
| **C095** | `RightsClearanceAudit`| Agency | agency, safety | `fraymus_check_rights_clearance` |
| **C096** | `BrandSafePromptRewriter`| Agency | agency, safety | `fraymus_rewrite_rights_safe_prompt` |
| **C097** | `DeliverableVerificationGate`| Agency | agency, truth | Acceptance Criteria Gatekeeper |
| **C098** | `TelemetrySanitizer` | Agency | agency, safety | `fraymus_build_redacted_error_report` |
| **C099** | `ServiceLevelAgreementTimer`| Agency | agency, tracking | SLA Clock & Escrow Checkpoint |
| **C100** | `AutonomousTeamOrchestrator`| Agency | agency, execution, connectivity | `fraymus_run_logic_chain` Engine |

---

## The 5 Digital Enterprise Archetypes

By combining subsets of the 100 components, we instantiate complete autonomous digital companies:

### 1. Sovereign IP & Patent Foundry (`FIRMX-01`)
- **Mission**: Autonomous legal-tech agency auditing code ASTs, verifying rights clearances, and minting signed Ed25519 patent disclosures.
- **Roster**: `C001, C002, C003, C022, C027, C073, C095, C096, C097`
- **Departments**: Legal Discovery, Rights & IP Clearance, Verification & Notarization.

### 2. Deep Science & Vulnerability Laboratory (`FIRMX-02`)
- **Mission**: Air-gapped firmware and binary reverse engineering laboratory diagnosing zero-days, byte entropy, and memory corruption.
- **Roster**: `C001, C004, C015, C017, C024, C071, C072, C074, C079, C080`
- **Departments**: Static Binary Analysis, Decompilation & AST, Exploit Defense & Gate.

### 3. Edge Enclave Mobile Intelligence Group (`FIRMX-03`)
- **Mission**: On-device iOS sovereign agent network running hardware-isolated Secure Enclave keys, CoreML inference, and zero-leak dictation.
- **Roster**: `C001, C009, C011, C012, C014, C081, C083, C084, C088, C090`
- **Departments**: Secure Enclave Crypto, Acoustic Shield & STT, Edge Mesh & Intents.

### 4. Converging Cinema & Autonomous VFX Studio (`FIRMX-04`)
- **Mission**: Film production company orchestrating 120-second dual-timeline converging narratives, OTIO pipelines, centisecond audio, and client portals.
- **Roster**: `C003, C051, C052, C053, C054, C056, C057, C063, C093, C094`
- **Departments**: Direction & Screenwriting, Camera & Multi-Angle Edit, Sound Design & Portals.

### 5. Autonomous Software Factory & Skill Swarm (`FIRMX-05`)
- **Mission**: Self-healing distributed agent swarm voting on verified skills, locking LLM prompt caches, and compiling zero-LLM parameter extractors.
- **Roster**: `C004, C008, C020, C021, C023, C026, C031, C034, C036, C100`
- **Departments**: Skill Induction & Voting, Prompt & Cache Doctor, Swarm Orchestrator & Mesh.

---

## The 59-Tool MCP Inventory

The ecosystem unifies 59 specialized MCP tools across 6 servers:
- **`@eyeoverthink/sva-gate`** (6 tools): `sva_seal_text`, `sva_mint_receipt`, `sva_verify_receipt`, `sva_check_opeg`, `sva_judge_audit`, `sva_crystallize_skill`.
- **`sva-mcp.mjs`** (36 tools): Streaming seals, stego scans, voice shields, L0 exploit filters, team agents, cron routines, OTIO exports, and REA engines.
- **`fray-band-mcp.mjs`** (4 tools): Collaborative agent jam orchestrator and stem generator.
- **`fray-scrape-mcp.mjs`** (4 tools): Scraping buffers, vectorization, and layout grids.
- **`fray-tape-mcp.mjs`** (4 tools): Device capture, circular loop buffers, and mid/side stereo matrix splitting.
- **`fray-ascii-mcp.mjs`** (5 tools): Terminal ASCII video animatics, frame slots, and cryptographic story chains.

---

## Detailed Specification & Architecture

See [`FRAYMUS_100_COMPONENTS_AND_PROBLEMS_COMPETITION.md`](FRAYMUS_100_COMPONENTS_AND_PROBLEMS_COMPETITION.md) for the exhaustive breakdown of all **100 Real-World Technical Problems** and the full **Combinator Tournament Scorecards**.

---

## License

Apache License 2.0. Copyright (c) 2026 Vaughn Scott (`@eyeoverthink`).
