// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 FIBEMATE Contributors
//
// A deliberately tiny corpus for the action's selftest. It names two
// algorithms so the scan has something to inventory; it is not a test vector
// and nothing here is executed.

const algorithm = 'AES-256-GCM';
const digest = 'SHA-256';

module.exports = { algorithm, digest };
