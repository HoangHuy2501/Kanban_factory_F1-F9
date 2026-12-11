const kanbanRequests = require('./kanbanRequests');

const nullableString = { type: 'string', nullable: true };
const number = { type: 'number' };

module.exports = {
    openapi: '3.0.3',
    info: {
        title: 'Kanban Factory F1–F9 API',
        version: '1.0.0',
    },
    servers: [{ url: '/' }],
    paths: {
        '/api/dashboard': {
            get: {
                tags: ['Dashboard'],
                summary: 'Lấy dữ liệu Kanban theo nhà máy và công đoạn',
                parameters: [{
                    name: 'key',
                    in: 'query',
                    required: true,
                    description: 'Mã Kanban tương ứng với nhà máy và công đoạn.',
                    schema: {
                        type: 'string',
                        enum: kanbanRequests.map(({ key }) => key),
                    },
                    example: 'F1_FINISHING',
                }],
                responses: {
                    200: {
                        description: 'Dữ liệu dashboard.',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['success', 'message', 'data'],
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        message: { type: 'string', example: 'dashboard' },
                                        data: {
                                            type: 'array',
                                            minItems: 1,
                                            maxItems: 1,
                                            items: {
                                                type: 'array',
                                                items: { $ref: '#/components/schemas/DashboardRow' },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                    400: {
                        description: 'Thiếu key hoặc key không hợp lệ.',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['error'],
                                    properties: { error: { type: 'string' } },
                                },
                                examples: {
                                    missingKey: { value: { error: 'Missing required parameter: key' } },
                                    invalidKey: { value: { error: 'Invalid dashboard key' } },
                                },
                            },
                        },
                    },
                    500: { description: 'Lỗi khi truy xuất hoặc xử lý dữ liệu.' },
                },
            },
        },
    },
    components: {
        schemas: {
            DashboardRow: {
                type: 'object',
                properties: {
                    groupName: nullableString,
                    process: { ...nullableString, description: 'Tên công đoạn dùng để chia tab.' },
                    plannedWorkers: number,
                    actualWorkers: number,
                    itemCode: nullableString,
                    poCode: nullableString,
                    wrkOrder: nullableString,
                    poQty: number,
                    operationStaff: nullableString,
                    goodsNo: nullableString,
                    goodsName: nullableString,
                    smv: { type: 'number', nullable: true },
                    plannedQty: number,
                    actualQty: {
                        type: 'number',
                        description: 'Bằng 0 khi không có dòng MySQL khớp với dòng SQL Server.',
                    },
                    completionRate: {
                        type: 'integer',
                        description: 'Tỷ lệ hoàn thành theo phần trăm, làm tròn đến số nguyên.',
                    },
                    varianceQty: number,
                    varianceHours: {
                        type: 'number',
                        description: 'Chênh lệch giờ, làm tròn đến 3 chữ số thập phân.',
                    },
                },
            },
        },
    },
};
