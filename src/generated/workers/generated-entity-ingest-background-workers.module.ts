import { Module } from '@nestjs/common';
import { EntityIngestToolsModule } from '@available-tools/entity-ingest-tools/entity-ingest-tools.module';
import { WorkerQueueInfrastructureModule } from '../../workers/worker-queue-infrastructure.module';

/**
 * Entity-ingest BullMQ processors (codegen):
 * - BuildDependentOpportunityWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-dependent-opportunity-54.worker.ts
 * - BuildOpportunityWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-opportunity-53.worker.ts
 * - BuildDependentPathwayStepsWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-dependent-pathway-steps-52.worker.ts
 * - BuildDependentPathwaysWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-dependent-pathways-51.worker.ts
 * - ScoreAssessmentWorker → available-tools/entity-ingest-tools/entity-ingest-worker/score-assessment-50.worker.ts
 * - BuildPathwayStepsWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-pathway-steps-49.worker.ts
 * - BuildPathwayWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-pathway-48.worker.ts
 * - BuildSkillGapWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-skill-gap-47.worker.ts
 * - BuildSkillPassportWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-skill-passport-46.worker.ts
 */

@Module({
    imports: [WorkerQueueInfrastructureModule, EntityIngestToolsModule],
    providers: [],
    exports: [EntityIngestToolsModule],
})
export class GeneratedEntityIngestBackgroundWorkersModule {}
