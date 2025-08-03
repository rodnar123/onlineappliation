/*
  Warnings:

  - Added the required column `applicationType` to the `Application` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `application` ADD COLUMN `applicationType` ENUM('NEW', 'READMIT') NOT NULL,
    ADD COLUMN `disciplinaryDetails` VARCHAR(191) NULL,
    ADD COLUMN `hasDisciplinaryIssues` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `hasPoliceRecord` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `lastProgramme` VARCHAR(191) NULL,
    ADD COLUMN `lastYearAttended` INTEGER NULL,
    ADD COLUMN `policeRecordDetails` VARCHAR(191) NULL,
    ADD COLUMN `policeReportUrl` VARCHAR(191) NULL,
    ADD COLUMN `previousStudentId` VARCHAR(191) NULL,
    ADD COLUMN `reasonForLeaving` VARCHAR(191) NULL;
