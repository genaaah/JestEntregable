import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksService } from './notebooks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Notebook } from './entities/notebook.entity';
import { Repository } from 'typeorm';

describe('NotebooksService', () => {
  let service: NotebooksService;
  let repo: Repository<Notebook>;

  const mockNotebook: Notebook = { id: 1, title: 'Test', content: 'Content' };

  const mockRepo = {
    find: jest.fn().mockResolvedValue([mockNotebook]),
    create: jest.fn().mockReturnValue(mockNotebook),
    save: jest.fn().mockResolvedValue(mockNotebook),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotebooksService,
        { provide: getRepositoryToken(Notebook), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<NotebooksService>(NotebooksService);
    repo = module.get<Repository<Notebook>>(getRepositoryToken(Notebook));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all notebooks', async () => {
      const result = await service.findAll();
      expect(result).toEqual([mockNotebook]);
      expect(repo.find).toHaveBeenCalled();
    });
  });

  describe('create', () => {
    it('should create and save a notebook', async () => {
      const dto = { title: 'Test', content: 'Content' };
      const result = await service.create(dto);
      expect(result).toEqual(mockNotebook);
      expect(repo.create).toHaveBeenCalledWith(dto);
      expect(repo.save).toHaveBeenCalledWith(mockNotebook);
    });
  });
});
