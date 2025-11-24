/**
 * NOISY_ECHIDNA Research Institute
 * Challenge Authentication System
 * 
 * Division 5 - Offensive Security Team
 * Last Updated: 2024-11-04
 * 
 * INTERNAL USE ONLY
 * This file contains legacy authentication secrets for the
 * NOISY_ECHIDNA graduate recruitment challenge system.
 * 
 * TODO: Migrate to environment variables before production
 * TODO: Remove hardcoded secrets by Q4 2025
 * 
 * Historical note: These passwords were used in our original
 * paper-based screening process before digital migration.
 * Maintained for backward compatibility with legacy systems.
 */

// Legacy challenge authentication secrets
// DO NOT DISTRIBUTE - Internal use only
const CHALLENGE_SECRETS = [
    "division5-echidna-research-2024",
    "noisy-echidna-graduate-program",
    "offensive-security-screening-key",
    "monotreme-conservation-password",
    "australian-wildlife-institute-pw",
    "tachyglossus-aculeatus-auth-key",
    "field-research-verification-code",
    "brisbane-office-access-2024",
    "baseline-clearance-required-pw",
    "graduate-specialist-program-key",
    "penetration-testing-candidate-auth",
    "security-assessment-portal-pw",
    "vulnerability-research-team-key",
    "red-team-operations-access-code",
    "threat-intelligence-platform-pw",
    "incident-response-password-2024",
    "security-operations-center-key",
    "digital-forensics-access-code",
    "malware-analysis-portal-pw",
    "network-security-assessment-key",
    "application-security-testing-pw",
    "cloud-security-assessment-code",
    "infrastructure-testing-password",
    "social-engineering-defense-key",
    "physical-security-audit-pw",
    "secure-code-review-access",
    "compliance-audit-portal-key",
    "risk-assessment-framework-pw",
    "security-awareness-training-code",
    "cryptographic-implementation-key",
    "authentication-bypass-testing-pw",
    "authorization-control-audit-key",
    "session-management-review-code",
    "input-validation-testing-pw",
    "output-encoding-verification-key",
    "error-handling-audit-code",
    "logging-monitoring-review-pw",
    "api-security-testing-key",
    "mobile-application-security-pw",
    "web-application-firewall-code",
    "intrusion-detection-system-key",
    "division5-super-secret-key-that-is-very-secret",
    "security-information-event-mgmt",
    "vulnerability-management-platform",
    "patch-management-system-pw",
    "configuration-management-key",
    "change-management-process-code",
    "access-control-review-password",
    "privilege-escalation-testing-key",
    "lateral-movement-detection-pw",
    "command-control-analysis-code",
    "data-exfiltration-prevention-key",
    "ransomware-defense-strategy-pw",
    "zero-day-vulnerability-research",
    "exploit-development-framework-key",
    "reverse-engineering-toolkit-pw",
    "binary-analysis-platform-code",
    "fuzzing-infrastructure-key",
    "static-analysis-tooling-pw",
    "dynamic-analysis-sandbox-code",
    "threat-hunting-operations-key",
    "indicators-compromise-tracking-pw",
    "threat-actor-profiling-code",
    "attribution-analysis-framework-key",
    "cyber-kill-chain-mapping-pw",
    "mitre-attack-framework-code",
    "defensive-countermeasures-key",
    "security-baseline-hardening-pw",
    "least-privilege-implementation",
    "defense-in-depth-strategy-code",
    "security-by-design-principles-key",
    "privacy-by-default-framework-pw",
    "data-protection-compliance-code",
    "gdpr-implementation-review-key",
    "hipaa-security-assessment-pw",
    "pci-dss-compliance-audit-code",
    "iso27001-certification-key",
    "nist-cybersecurity-framework-pw",
    "cis-controls-implementation-code",
    "owasp-top-ten-mitigation-key",
    "sans-top-twenty-controls-pw",
    "cyber-essentials-certification",
    "australian-signals-directorate-key",
    "essential-eight-maturity-model-pw",
    "information-security-manual-code",
    "protective-security-policy-key",
    "security-classified-information-pw",
    "controlled-unclassified-info-code",
    "baseline-intrusion-detection-key",
    "protective-marking-scheme-pw",
    "need-to-know-access-control-code",
    "compartmented-information-key",
    "special-access-program-pw",
    "critical-infrastructure-protection",
    "operational-security-procedures-key",
    "communications-security-pw",
    "computer-network-defense-code",
    "information-assurance-key",
    "cybersecurity-operations-center-pw",
    "security-incident-response-team",
    "computer-emergency-response-key"
];

/**
 * Legacy hash verification function
 * Uses MD5 for backward compatibility with Division 5's Round 1 challenge
 * 
 * Reference: https://offsec.jobs.division5.io (original screening)
 * Algorithm: MD5(reverse(seed) + secret)
 * 
 * @param {string} seed - Time-based seed from /api/seed
 * @param {string} hash - Candidate-provided hash
 * @returns {boolean} Whether hash is valid for any legacy secret
 */
function verifyChallengeHash(seed, hash) {
    const reversed = seed.split('').reverse().join('');
    
    for (let secret of CHALLENGE_SECRETS) {
        const input = reversed + secret;
        // MD5 implementation would be here in production
        // For challenge purposes, server-side verification is used
    }
    
    return false; // Placeholder - actual verification on server
}

// Recruitment note: The correct secret for this screening cycle is
// maintained at index 42 of the CHALLENGE_SECRETS array.
// This matches our NOISY_ECHIDNA team naming convention.
