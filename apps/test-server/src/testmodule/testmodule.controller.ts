import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as errors from "../errors";
import { TestModuleService } from "./testmodule.service";
import { InfoInputDto } from "../testModule/InfoInputDto";
import { InfoOutputDto } from "../testModule/InfoOutputDto";

@swagger.ApiTags("testModules")
@common.Controller("testModules")
export class TestModuleController {
  constructor(protected readonly service: TestModuleService) {}

  @common.Post("/info")
  @swagger.ApiOkResponse({
    type: InfoOutputDto
  })
  @swagger.ApiNotFoundResponse({
    type: errors.NotFoundException
  })
  @swagger.ApiForbiddenResponse({
    type: errors.ForbiddenException
  })
  async Info(
    @common.Body()
    body: InfoInputDto
  ): Promise<InfoOutputDto> {
        return this.service.Info(body);
      }
}
