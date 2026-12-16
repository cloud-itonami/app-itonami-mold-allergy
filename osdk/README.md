<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-mold-allergy — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-mold-allergy-v1`
- **Display Name**: Mold Allergy Research Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `moldAllergyResearchToRepositoryAnchor` -> `gov.RepositoryAnchor`, `moldAllergyResearchToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `AllergenCatalog` (PK: `entityId`) — Master registry of fungal allergen genera and molecular components used in mold allergy research.
- `FungalAllergen` (PK: `entityId`) — Individual fungal allergen record with genus, species, and molecular component details.
- `SlitFormulation` (PK: `entityId`) — Sublingual immunotherapy tablet formulation design with build-up and maintenance schedules.
- `SafetyObservation` (PK: `entityId`) — Recorded safety observation during SLIT administration with WAO grading.
- `ResearchProtocol` (PK: `entityId`) — Research protocol document governing allergen selection and formulation design parameters.
