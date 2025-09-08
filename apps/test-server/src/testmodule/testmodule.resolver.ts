import * as graphql from "@nestjs/graphql";
import { InfoInputDto } from "../testModule/InfoInputDto";
import { InfoOutputDto } from "../testModule/InfoOutputDto";
import { TestModuleService } from "./testmodule.service";

export class TestModuleResolver {
  constructor(protected readonly service: TestModuleService) {}

  @graphql.Query(() => InfoOutputDto)
  async Info(
    @graphql.Args()
    args: InfoInputDto
  ): Promise<InfoOutputDto> {
    return this.service.Info(args);
  }
}
