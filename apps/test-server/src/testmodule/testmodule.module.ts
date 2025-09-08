import { Module } from "@nestjs/common";
import { TestModuleService } from "./testmodule.service";
import { TestModuleController } from "./testmodule.controller";
import { TestModuleResolver } from "./testmodule.resolver";

@Module({
  controllers: [TestModuleController],
  providers: [TestModuleService, TestModuleResolver],
  exports: [TestModuleService],
})
export class TestModuleModule {}
