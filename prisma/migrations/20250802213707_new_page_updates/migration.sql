/*
  Warnings:

  - Added the required column `nextOfKinAddress` to the `Application` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nextOfKinName` to the `Application` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nextOfKinPhone` to the `Application` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nextOfKinRelationship` to the `Application` table without a default value. This is not possible if the table is not empty.
  - Added the required column `residentialAddress` to the `Application` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `application` ADD COLUMN `certificateUrl` VARCHAR(191) NULL,
    ADD COLUMN `idPhotoUrl` VARCHAR(191) NULL,
    ADD COLUMN `nextOfKinAddress` VARCHAR(191) NOT NULL,
    ADD COLUMN `nextOfKinEmail` VARCHAR(191) NULL,
    ADD COLUMN `nextOfKinName` VARCHAR(191) NOT NULL,
    ADD COLUMN `nextOfKinPhone` VARCHAR(191) NOT NULL,
    ADD COLUMN `nextOfKinRelationship` VARCHAR(191) NOT NULL,
    ADD COLUMN `postalAddress` VARCHAR(191) NULL,
    ADD COLUMN `residentialAddress` VARCHAR(191) NOT NULL;

-- CreateTable
CREATE TABLE `Reference` (
    `id` VARCHAR(191) NOT NULL,
    `applicationId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `position` VARCHAR(191) NOT NULL,
    `organization` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(191) NOT NULL,
    `relationship` VARCHAR(191) NOT NULL,
    `yearsKnown` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Reference` ADD CONSTRAINT `Reference_applicationId_fkey` FOREIGN KEY (`applicationId`) REFERENCES `Application`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
