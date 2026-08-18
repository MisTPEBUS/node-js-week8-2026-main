/**
 * @typedef {import('typeorm').MigrationInterface} MigrationInterface
 * @typedef {import('typeorm').QueryRunner} QueryRunner
 */

/**
 * @class
 * @implements {MigrationInterface}
 */
module.exports = class AddCourseRule1787019011571 {
    name = 'AddCourseRule1787019011571'

    /**
     * @param {QueryRunner} queryRunner
     */
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "COURSE" ADD CONSTRAINT "CHK_COURSE_END_AFTER_START" CHECK ("end_at" > "start_at")`);
        await queryRunner.query(`ALTER TABLE "COURSE" ADD CONSTRAINT "CHK_COURSE_MAX_PARTICIPANTS_POSITIVE" CHECK ("max_participants" > 0)`);
    }

    /**
     * @param {QueryRunner} queryRunner
     */
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "COURSE" DROP CONSTRAINT "CHK_COURSE_MAX_PARTICIPANTS_POSITIVE"`);
        await queryRunner.query(`ALTER TABLE "COURSE" DROP CONSTRAINT "CHK_COURSE_END_AFTER_START"`);
    }
}
