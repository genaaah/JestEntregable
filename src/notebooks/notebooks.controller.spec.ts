import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { CreateNotebookDto } from './dto/create-notebook.dto';
import { Notebook } from './entities/notebook.entity';
import { HttpException } from '@nestjs/common';

describe('NotebooksController', () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  const mockNotebook: Notebook = { id: 1, title: 'Test', content: 'Content' };

  const mockService = {
    findAll: jest.fn().mockResolvedValue([mockNotebook]),
    create: jest.fn().mockImplementation((dto: CreateNotebookDto) =>
      Promise.resolve({ id: 2, ...dto }),
    ),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [{ provide: NotebooksService, useValue: mockService }],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of notebooks', async () => {
      expect(await controller.findAll()).toEqual([mockNotebook]);
      expect(service.findAll).toHaveBeenCalled();
    });

    it('should throw HttpException on error', async () => {
      jest.spyOn(service, 'findAll').mockRejectedValueOnce(new Error());
      await expect(controller.findAll()).rejects.toThrow(HttpException);
    });
  });

  describe('create', () => {
    it('should create a new notebook', async () => {
      const dto: CreateNotebookDto = { title: 'New', content: 'Note' };
      const result = await controller.create(dto);
      expect(result).toEqual({ id: 2, ...dto });
      expect(service.create).toHaveBeenCalledWith(dto);
    });

    it('should throw HttpException on error', async () => {
      jest.spyOn(service, 'create').mockRejectedValueOnce(new Error());
      await expect(controller.create({ title: 'Fail', content: '' })).rejects.toThrow(HttpException);
    });
  });
});
