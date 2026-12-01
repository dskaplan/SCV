-- AlterTable
-- When the couple first copied the household's save-the-date link. Nullable:
-- households whose link was never copied read as "not sent".
ALTER TABLE "Household" ADD COLUMN "saveTheDateSentAt" TIMESTAMP(3);
